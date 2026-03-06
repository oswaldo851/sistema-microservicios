package com.mascota.auth_service.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false)
    private String email;
    @Column(nullable = true)
    private String password;
    @Column(nullable = false)
    private String role;
    @Column(nullable = false)
    private String status;
    @Column(nullable = false)
    private String provider;

    // getters y setters
    public Long getId() {return id;}
    public void setId(Long id) {this.id = id;}
    public String getEmail() {return email;}
    public void setEmail(String email) {this.email = email;}
    public String getPassword() {return password;}
    public void setPassword(String password) {this.password = password;}
    public String getRole() {return role;}
    public void setRole(String role) {this.role = role;}
    public String getStatus() {return status;}
    public void setStatus(String status) {this.status = status;}
    public String getProvider() {return provider;}
    public void setProvider(String provider) {this.provider = provider;}
}
