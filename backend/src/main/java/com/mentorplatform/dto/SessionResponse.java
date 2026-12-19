
package com.mentorplatform.dto;

import com.mentorplatform.enums.SessionStatus;

import java.time.LocalDateTime;

public record SessionResponse(

        Long id,
        String roomId,
        String title,
        String description,

        Long mentorId,
        String mentorName,

        Long studentId,
        String studentName,
        String studentEmail,

        SessionStatus status,

        LocalDateTime createdAt,
        LocalDateTime startedAt,
        LocalDateTime endedAt

) {}