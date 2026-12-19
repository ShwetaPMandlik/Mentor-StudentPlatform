
package com.mentorplatform.repository;

import com.mentorplatform.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface SessionRepository
        extends JpaRepository<Session, Long> {

    @Query("""
        SELECT s FROM Session s
        WHERE s.mentor.email = :email
           OR s.student.email = :email
        ORDER BY s.createdAt DESC
    """)
    List<Session> findUserSessions(
            @Param("email") String email
    );

    @Query("""
        SELECT s FROM Session s
        WHERE s.id = :id
          AND (s.mentor.email = :email
               OR s.student.email = :email)
    """)
    Optional<Session> findAccessibleSession(
            @Param("id") Long id,
            @Param("email") String email
    );

    boolean existsByRoomId(String roomId);
}