package com.mascota.auth_service.dto;

public class LoginResponse {
    private Long id;
    private String email;
    private String role;
    private String status;

    public LoginResponse(Long id, String email, String role, String status) {
        this.id = id;
        this.email = email;
        this.role = role;
        this.status = status;
    }

    // getters
    public Long getId() { return id; }
    public String getEmail() { return email; }
    public String getRole() { return role; }
    public String getStatus() { return status; }
}
