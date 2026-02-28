package com.mascota.auth_service.service;

import com.mascota.auth_service.component.JwtUtil;
import com.mascota.auth_service.entity.User;
import com.mascota.auth_service.repository.UserRepository;

import java.util.Map;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public User register(String email, String password, String role) {

        if (userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Usuario ya existe");
        }

        User user = new User();
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));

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

        return userRepository.save(user);
    }

    public Map<String, Object> login(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no existe"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Credenciales inválidas");
        }

        String token = jwtUtil.generateToken(user);

        return Map.of(
                "token", token,
                "user", user
        );
    }

    public void updateStatus(Long userId, String status) {
    User user = userRepository.findById(userId)
        .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

    user.setStatus(status);
    userRepository.save(user);
}
}

