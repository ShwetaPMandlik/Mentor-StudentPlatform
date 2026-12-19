
package com.mentorplatform.dto;

import lombok.Getter;

@Getter
public class AuthResponse {

    private String token;
    private Long userId;
    private String name;
    private String role;

    public AuthResponse() {
    }

    public AuthResponse(String token, Long userId,
                        String name, String role) {
        this.token = token;
        this.userId = userId;
        this.name = name;
        this.role = role;
    }

}
