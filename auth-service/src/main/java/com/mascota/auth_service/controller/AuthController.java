package com.mascota.auth_service.controller;

import com.mascota.auth_service.service.AuthService;
import com.mascota.auth_service.service.RefreshTokenService;

import jakarta.servlet.http.HttpServletRequest;

import com.mascota.auth_service.dto.LoginRequest;
import com.mascota.auth_service.dto.RefreshRequest;
import com.mascota.auth_service.dto.RegisterRequest;
import com.mascota.auth_service.dto.UpdateStatusRequest;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;
    private final RefreshTokenService refreshTokenService;

    public AuthController(AuthService authService,
                      RefreshTokenService refreshTokenService) {
    this.authService = authService;
    this.refreshTokenService = refreshTokenService;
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
public ResponseEntity<?> login(
        @RequestBody LoginRequest request,
        HttpServletRequest httpRequest
) {

    String device = httpRequest.getHeader("User-Agent");
    String ip = httpRequest.getRemoteAddr();

    return ResponseEntity.ok(
        authService.login(
            request.getEmail(),
            request.getPassword(),
            device,
            ip
        )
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
@PostMapping("/refresh")
    public ResponseEntity<?> refresh(@RequestBody RefreshRequest request) {

        return ResponseEntity.ok(
                authService.refresh(request.getRefreshToken())
        );
    }
    @PostMapping("/logout")
public ResponseEntity<?> logout(@RequestBody RefreshRequest request){

    refreshTokenService.revokeByToken(request.getRefreshToken());

    return ResponseEntity.ok().build();
}

}
