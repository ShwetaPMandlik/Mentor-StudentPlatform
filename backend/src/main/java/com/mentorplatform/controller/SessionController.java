
package com.mentorplatform.controller;

import com.mentorplatform.dto.CreateSessionRequest;
import com.mentorplatform.dto.SessionResponse;
import com.mentorplatform.service.SessionService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {

    private final SessionService sessionService;

    public SessionController(SessionService sessionService) {
        this.sessionService = sessionService;
    }

    // Create session
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SessionResponse createSession(
            @Valid @RequestBody CreateSessionRequest request,
            Authentication authentication) {

        return sessionService.createSession(
                request,
                authentication.getName()
        );
    }

    // Get logged-in user's sessions
    @GetMapping
    public List<SessionResponse> getUserSessions(
            Authentication authentication) {

        return sessionService.getUserSessions(
                authentication.getName()
        );
    }

    // Get session details
    @GetMapping("/{id}")
    public SessionResponse getSession(
            @PathVariable Long id,
            Authentication authentication) {

        return sessionService.getSession(
                id,
                authentication.getName()
        );
    }

    // Join private session
    @PostMapping("/{id}/join")
    public SessionResponse joinSession(
            @PathVariable Long id,
            Authentication authentication) {

        return sessionService.joinSession(
                id,
                authentication.getName()
        );
    }

    // End private session
    @PostMapping("/{id}/end")
    public SessionResponse endSession(
            @PathVariable Long id,
            Authentication authentication) {

        return sessionService.endSession(
                id,
                authentication.getName()
        );
    }
}