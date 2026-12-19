
package com.mentorplatform.service;

import com.mentorplatform.dto.CreateSessionRequest;
import com.mentorplatform.dto.SessionResponse;
import com.mentorplatform.entity.Session;
import com.mentorplatform.entity.User;
import com.mentorplatform.enums.SessionStatus;
import com.mentorplatform.repository.SessionRepository;
import com.mentorplatform.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.HexFormat;
import java.util.List;

@Service
public class SessionService {

    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;

    private final SecureRandom secureRandom = new SecureRandom();

    public SessionService(
            SessionRepository sessionRepository,
            UserRepository userRepository) {

        this.sessionRepository = sessionRepository;
        this.userRepository = userRepository;
    }

    // 1. Create private session
    @Transactional
    public SessionResponse createSession(
            CreateSessionRequest request,
            String mentorEmail) {

        User mentor = getUser(mentorEmail);

        // Only mentor can create a session
        validateRole(mentor, "MENTOR");

        User student = getUser(request.studentEmail());

        // Only student can be assigned
        validateRole(student, "STUDENT");

        Session session = new Session();

        session.setTitle(request.title());
        session.setDescription(request.description());

        session.setMentor(mentor);
        session.setStudent(student);

        session.setRoomId(generateRoomId());

        session.setStatus(SessionStatus.SCHEDULED);

        Session savedSession =
                sessionRepository.save(session);

        return mapToResponse(savedSession);
    }

    // 2. Get sessions belonging to logged-in user
    @Transactional(readOnly = true)
    public List<SessionResponse> getUserSessions(
            String email) {

        return sessionRepository.findUserSessions(email)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // 3. Get session details
    @Transactional(readOnly = true)
    public SessionResponse getSession(
            Long sessionId,
            String email) {

        Session session = getAccessibleSession(
                sessionId,
                email
        );

        return mapToResponse(session);
    }

    // 4. Join private session
    @Transactional
    public SessionResponse joinSession(
            Long sessionId,
            String email) {

        Session session = getAccessibleSession(
                sessionId,
                email
        );

        // Reject ended sessions
        if (session.getStatus() == SessionStatus.ENDED) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This session has already ended"
            );
        }

        // First authorized join activates session
        if (session.getStatus() == SessionStatus.SCHEDULED) {

            session.setStatus(SessionStatus.ACTIVE);
            session.setStartedAt(LocalDateTime.now());

            session = sessionRepository.save(session);
        }

        return mapToResponse(session);
    }

    // 5. End session (mentor only)
    @Transactional
    public SessionResponse endSession(
            Long sessionId,
            String email) {

        Session session = getAccessibleSession(
                sessionId,
                email
        );

        // Only assigned mentor can end the session
        if (!session.getMentor().getEmail().equals(email)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only the assigned mentor can end this session"
            );
        }

        if (session.getStatus() == SessionStatus.ENDED) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Session is already ended"
            );
        }

        session.setStatus(SessionStatus.ENDED);
        session.setEndedAt(LocalDateTime.now());

        session = sessionRepository.save(session);

        return mapToResponse(session);
    }

    // Find user by authenticated email
    private User getUser(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "User not found"
                        )
                );
    }

    // Validate mentor/student role
    private void validateRole(
            User user,
            String expectedRole) {

        String actualRole = user.getRole().toString();

        if (actualRole.startsWith("ROLE_")) {
            actualRole = actualRole.substring(5);
        }

        if (!actualRole.equals(expectedRole)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "User must have role " + expectedRole
            );
        }
    }

    // Verify that logged-in user belongs to session
    private Session getAccessibleSession(
            Long sessionId,
            String email) {

        return sessionRepository
                .findAccessibleSession(sessionId, email)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Session not found or access denied"
                        )
                );
    }

    // Generate unpredictable room identifier
    private String generateRoomId() {

        String roomId;

        do {
            byte[] randomBytes = new byte[4];

            secureRandom.nextBytes(randomBytes);

            roomId = "MENTOR-" +
                    HexFormat.of()
                            .withUpperCase()
                            .formatHex(randomBytes);

        } while (sessionRepository.existsByRoomId(roomId));

        return roomId;
    }

    // Convert entity into response DTO
    private SessionResponse mapToResponse(Session session) {

        return new SessionResponse(
                session.getId(),
                session.getRoomId(),
                session.getTitle(),
                session.getDescription(),

                session.getMentor().getId(),
                session.getMentor().getName(),

                session.getStudent().getId(),
                session.getStudent().getName(),
                session.getStudent().getEmail(),

                session.getStatus(),

                session.getCreatedAt(),
                session.getStartedAt(),
                session.getEndedAt()
        );
    }
}