package com.mascota.auth_service.dto;

public class UserAdminDTO {

    private Long id;
    private String role;
    private String status;

    public UserAdminDTO(Long id, String role, String status) {
        this.id = id;
        this.role = role;
        this.status = status;
    }

    public Long getId() { return id; }
    public String getRole() { return role; }
    public String getStatus() { return status; }
}
