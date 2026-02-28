package com.mascota.auth_service.controller;

import com.mascota.auth_service.service.AuthService;
import com.mascota.auth_service.dto.LoginRequest;
import com.mascota.auth_service.dto.RegisterRequest;
import com.mascota.auth_service.dto.UpdateStatusRequest;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(
            authService.register(
                request.getEmail(), 
                request.getPassword(),
                request.getRole())
        );
    }

    @PostMapping("/login")
public ResponseEntity<?> login(@RequestBody LoginRequest request) {
    return ResponseEntity.ok(
        authService.login(request.getEmail(), request.getPassword())
    );
}
@PatchMapping("/users/status")
public ResponseEntity<?> updateStatus(
        Authentication authentication,
        @RequestBody UpdateStatusRequest request
) {
    Long userId = Long.parseLong(authentication.getName());

    authService.updateStatus(userId, request.getStatus());

    return ResponseEntity.ok().build();
}

}
