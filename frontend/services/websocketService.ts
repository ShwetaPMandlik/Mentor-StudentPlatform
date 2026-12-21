
import { Client, IMessage } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface ChatMessage {
    senderId: number;
    senderName: string;
    content: string;
    roomId: string;
    timestamp: string;
}

export function createChatClient(
    roomId: string,
    onMessage: (message: ChatMessage) => void
): Client {

    const client = new Client({

        webSocketFactory: () =>
            new SockJS(`${API_URL}/ws`),

        reconnectDelay: 5000,

        onConnect: () => {

            console.log("WebSocket connected!");

            client.subscribe(
                `/topic/chat/${roomId}`,
                (message: IMessage) => {

                    const chatMessage: ChatMessage =
                        JSON.parse(message.body);

                    onMessage(chatMessage);
                }
            );
        },

        onStompError: (frame) => {
            console.error("STOMP error:", frame.headers["message"]);
        },

        onWebSocketError: (error) => {
            console.error("WebSocket error:", error);
        }
    });

    return client;
}