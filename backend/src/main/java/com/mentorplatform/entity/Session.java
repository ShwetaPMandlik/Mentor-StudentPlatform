
package com.mentorplatform.entity;

import com.mentorplatform.enums.SessionStatus;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Setter
@Getter
@Entity
@Table(
        name = "mentor_sessions",
        indexes = {
                @Index(name = "idx_session_mentor", columnList = "mentor_id"),
                @Index(name = "idx_session_student", columnList = "student_id")
        }
)
public class Session {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
            name = "room_id",
            nullable = false,
            unique = true,
            length = 50
    )
    private String roomId;

    @Column(nullable = false, length = 150)
    private String title;

    @Setter
    @Column(length = 1000)
    private String description;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "mentor_id", nullable = false)
    private User mentor;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private SessionStatus status;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime startedAt;

    private LocalDateTime endedAt;

    @Version
    private Long version;

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();

        if (status == null) {
            status = SessionStatus.SCHEDULED;
        }
    }

    // Getters and Setters

}