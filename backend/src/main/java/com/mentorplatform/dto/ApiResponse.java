
package com.mentorplatform.dto;

import lombok.Getter;

@Getter
public class ApiResponse {

    private String message;

    public ApiResponse() {
    }

    public ApiResponse(String message) {
        this.message = message;
    }

}
