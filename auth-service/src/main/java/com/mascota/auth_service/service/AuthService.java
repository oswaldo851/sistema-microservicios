package com.mascota.auth_service.service;

import com.mascota.auth_service.component.JwtUtil;
import com.mascota.auth_service.dto.AuthResponse;
import com.mascota.auth_service.entity.User;
import com.mascota.auth_service.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.mascota.auth_service.entity.RefreshToken;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final RefreshTokenService refreshTokenService;
    private final AuthCacheService authCacheService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil,
                   RefreshTokenService refreshTokenService,
                AuthCacheService authCacheService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.refreshTokenService = refreshTokenService;
        this.authCacheService = authCacheService;
    }

    public AuthResponse register(String email, String password, String role) {

        if (userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Usuario ya existe");
        }

        User user = new User();
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setProvider("local");

        switch (role.toLowerCase()) {
            case "admin" -> {
                user.setRole("ROLE_ADMIN");
                user.setStatus("accepted");
            }
            case "bonesetter" -> {
                user.setRole("ROLE_BONESETTER");
                user.setStatus("user");
            }
            case "herbalist" -> {
                user.setRole("ROLE_HERBALIST");
                user.setStatus("user");
            }
            case "front" -> {
                user.setRole("ROLE_USER");
                user.setStatus("user");
            }
            default -> throw new RuntimeException("El rol aun no esta disponible");
        }

        userRepository.save(user);

        String token = jwtUtil.generateToken(user);

        authCacheService.saveToken(
        token,
        user.getId().toString(),
        900
        );

        RefreshToken refreshToken =
    refreshTokenService.createRefreshToken(
        user.getId(),
        "register-device",
        "unknown-ip"
    );

        return new AuthResponse(
                token,
                refreshToken.getToken(),
                user.getId(),
                user.getEmail(),
                user.getRole(),
                user.getStatus()
        );
    }

    public AuthResponse login(String email, String password, String device, String ip) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no existe"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Credenciales inválidas");
        }

        String accessToken = jwtUtil.generateToken(user);

        authCacheService.saveToken(
        accessToken,
        user.getId().toString(),
        900 // 15 minutos
        );

        RefreshToken refreshToken =
        refreshTokenService.createRefreshToken(
                user.getId(),
                device,
                ip
        );

        return new AuthResponse(
                accessToken,
                refreshToken.getToken(),
                user.getId(),
                user.getEmail(),
                user.getRole(),
                user.getStatus()
        );
    }

    public AuthResponse refresh(String refreshTokenString){

        RefreshToken token = refreshTokenService
                .findByToken(refreshTokenString)
                .orElseThrow(() -> new RuntimeException("Token no encontrado"));

        if(token.isRevoked()){
            throw new RuntimeException("Token comprometido");
        }

        if(refreshTokenService.isExpired(token)){
            throw new RuntimeException("Token expirado");
        }

        refreshTokenService.revokeToken(token);

        RefreshToken newToken =
        refreshTokenService.createRefreshToken(
        token.getUserId(),
        token.getDevice(),
        token.getIpAddress()
        );

        User user = userRepository.findById(token.getUserId())
                .orElseThrow();

        String accessToken = jwtUtil.generateToken(user);

        authCacheService.saveToken(
        accessToken,
        user.getId().toString(),
        900
        );

        return new AuthResponse(
                accessToken,
                newToken.getToken(),
                user.getId(),
                user.getEmail(),
                user.getRole(),
                user.getStatus()
        );
    }

    public AuthResponse loginWithOAuth(String email) {

        User user = userRepository.findByEmail(email)
        .orElseGet(() -> {
            User newUser = new User();
            newUser.setEmail(email);
            newUser.setPassword(null);
            newUser.setProvider("google");
            newUser.setRole("ROLE_USER");
            newUser.setStatus("accepted");
            return userRepository.save(newUser);
        });

        String token = jwtUtil.generateToken(user);

        authCacheService.saveToken(
        token,
        user.getId().toString(),
        900
        );

        RefreshToken refreshToken =
        refreshTokenService.createRefreshToken(
        user.getId(),
        "google-oauth",
        "unknown-ip"
        );

        return new AuthResponse(
                token,
                refreshToken.getToken(),
                user.getId(),
                user.getEmail(),
                user.getRole(),
                user.getStatus()
        );
    }

    public void updateStatus(Long userId, String status) {
        User user = userRepository.findById(userId)
        .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        user.setStatus(status);
        userRepository.save(user);
    }
}

