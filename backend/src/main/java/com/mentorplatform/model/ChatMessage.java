package com.mentorplatform.model;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Setter
@Getter
public class ChatMessage {

    private Long senderId;
    private String senderName;
    private String content;
    private String roomId;
    private LocalDateTime timestamp;

    public ChatMessage() {
    }

}
