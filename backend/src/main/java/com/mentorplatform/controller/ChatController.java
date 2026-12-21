package com.mentorplatform.controller;

import com.mentorplatform.model.ChatMessage;

import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import org.springframework.stereotype.Controller;

import java.time.LocalDateTime;

@Controller
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;

    public ChatController(
            SimpMessagingTemplate messagingTemplate) {

        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/chat/{roomId}")
    public void sendMessage(
            @DestinationVariable String roomId,
            ChatMessage message) {

        message.setRoomId(roomId);

        message.setTimestamp(LocalDateTime.now());

        // Broadcast message to all users in the same room
        messagingTemplate.convertAndSend(
                "/topic/chat/" + roomId,
                message
        );
    }
}