package com.mascota.auth_service.dto;

public class AuthResponse {

    private String token;
    private String refreshToken;
    private Long id;
    private String email;
    private String role;
    private String status;

    public AuthResponse(String token, String refreshToken, Long id, String email, String role, String status) {
        this.token = token;
        this.refreshToken = refreshToken;
        this.id = id;
        this.email = email;
        this.role = role;
        this.status = status;
    }

    public String getToken() { return token; }
    public String getRefreshToken() { return refreshToken; }
    public Long getId() { return id; }
    public String getEmail() { return email; }
    public String getRole() { return role; }
    public String getStatus() { return status; }
}
