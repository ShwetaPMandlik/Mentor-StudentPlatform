
"use client";

import { useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

interface ChatMessage {
    senderId: string;
    senderName: string;
    content: string;
    roomId: string;
    timestamp: string;
}

interface ChatBoxProps {
    roomId: string;
    senderId: string;
    senderName: string;
}

const API_URL =
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export default function ChatBox({
                                    roomId,
                                    senderId,
                                    senderName,
                                }: ChatBoxProps) {

    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [message, setMessage] = useState("");
    const [connected, setConnected] = useState(false);
    const [connectionStatus, setConnectionStatus] =
        useState("Connecting...");

    const clientRef = useRef<Client | null>(null);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {

        setMessages([]);
        setConnected(false);
        setConnectionStatus("Connecting...");

        const socketUrl = `${API_URL}/ws`;

        console.log("Connecting to:", socketUrl);

        const client = new Client({

            webSocketFactory: () => new SockJS(socketUrl),

            reconnectDelay: 5000,

            debug: (message) => {
                console.log("STOMP:", message);
            },

            onConnect: () => {

                console.log("WebSocket connected successfully");

                setConnected(true);
                setConnectionStatus("Connected");

                client.subscribe(
                    `/topic/chat/${roomId}`,
                    (response) => {

                        try {

                            const receivedMessage: ChatMessage =
                                JSON.parse(response.body);

                            setMessages((previous) => [
                                ...previous,
                                receivedMessage,
                            ]);

                        } catch (error) {
                            console.error(
                                "Message parsing failed:",
                                error
                            );
                        }
                    }
                );
            },

            onDisconnect: () => {

                console.log("WebSocket disconnected");

                setConnected(false);
                setConnectionStatus("Disconnected");
            },

            onStompError: (frame) => {

                console.error("STOMP ERROR:", frame.headers);
                console.error("STOMP BODY:", frame.body);

                setConnected(false);
                setConnectionStatus("Server error");
            },

            onWebSocketError: (error) => {

                console.error("WebSocket error:", error);

                setConnected(false);
                setConnectionStatus("Connection failed");
            },

            onWebSocketClose: (event) => {

                console.error(
                    "WebSocket closed:",
                    event.code,
                    event.reason
                );

                setConnected(false);
                setConnectionStatus("Disconnected - retrying");
            },
        });

        clientRef.current = client;

        client.activate();

        return () => {

            clientRef.current = null;

            void client.deactivate();

            setConnected(false);
        };

    }, [roomId]);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        });

    }, [messages]);

    const sendMessage = () => {

        const trimmedMessage = message.trim();

        if (!trimmedMessage) {
            return;
        }

        const client = clientRef.current;

        if (!client?.connected) {

            console.warn(
                "Cannot send message: WebSocket is disconnected."
            );

            setConnectionStatus("Waiting for connection");

            return;
        }

        const chatMessage: ChatMessage = {

            senderId,
            senderName,
            content: trimmedMessage,
            roomId,
            timestamp: new Date().toISOString(),

        };

        try {

            client.publish({

                destination: `/app/chat/${roomId}`,

                body: JSON.stringify(chatMessage),

            });

            setMessage("");

        } catch (error) {

            console.error("Message sending failed:", error);
        }
    };

    return (

        <div className="flex h-[550px] flex-col overflow-hidden rounded-xl border border-gray-700 bg-gray-900">

            {/* Header */}

            <div className="flex items-center justify-between border-b border-gray-700 p-4">

                <h2 className="text-lg font-semibold text-white">
                    Session Chat
                </h2>

                <span className={`text-sm ${
                    connected
                        ? "text-green-400"
                        : "text-yellow-400"
                }`}>
                    ● {connectionStatus}
                </span>

            </div>

            {/* Messages */}

            <div className="flex-1 space-y-4 overflow-y-auto p-4">

                {messages.length === 0 && (

                    <p className="mt-20 text-center text-gray-500">
                        No messages yet. Start the conversation!
                    </p>

                )}

                {messages.map((msg, index) => {

                    const ownMessage =
                        String(msg.senderId) === String(senderId);

                    return (

                        <div
                            key={`${msg.timestamp}-${index}`}
                            className={`flex ${
                                ownMessage
                                    ? "justify-end"
                                    : "justify-start"
                            }`}
                        >

                            <div className={`max-w-[75%] rounded-xl p-3 ${
                                ownMessage
                                    ? "bg-blue-600"
                                    : "bg-gray-700"
                            }`}>

                                <p className="mb-1 text-xs font-semibold text-gray-200">
                                    {ownMessage
                                        ? "You"
                                        : msg.senderName}
                                </p>

                                <p className="break-words text-sm text-white">
                                    {msg.content}
                                </p>

                                <p className="mt-2 text-right text-xs text-gray-300">
                                    {new Date(
                                        msg.timestamp
                                    ).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </p>

                            </div>

                        </div>
                    );
                })}

                <div ref={bottomRef} />

            </div>

            {/* Message Input */}

            <div className="flex gap-2 border-t border-gray-700 p-4">

                <input
                    type="text"
                    value={message}
                    onChange={(e) =>
                        setMessage(e.target.value)
                    }
                    onKeyDown={(e) => {

                        if (e.key === "Enter") {
                            sendMessage();
                        }

                    }}
                    placeholder="Type your message..."
                    className="min-w-0 flex-1 rounded-lg border border-gray-600 bg-gray-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                />

                <button
                    onClick={sendMessage}
                    disabled={!message.trim()}
                    className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Send
                </button>

            </div>

        </div>
    );
}