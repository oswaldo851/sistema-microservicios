package com.mascota.auth_service.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mascota.auth_service.entity.User;
import com.mascota.auth_service.dto.UserAdminDTO;
import com.mascota.auth_service.repository.UserRepository;

@RestController
@RequestMapping("/admin")
public class AdminController {
    private final UserRepository userRepository;

    public AdminController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/dashboard")
    public String dashboard() {
        return "Solo admins aquí 👑";
    }
    @GetMapping("/users")
public List<UserAdminDTO> getPendingUsers() {
    return userRepository.findByStatus("pending")
            .stream()
            .map(user -> new UserAdminDTO(
                    user.getId(),
                    user.getRole(),
                    user.getStatus()
            ))
            .toList();
}
@PutMapping("/users/{id}/accept")
public ResponseEntity<?> acceptUser(@PathVariable Long id) {

    User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

    user.setStatus("accepted");

    userRepository.save(user);

    return ResponseEntity.ok().build();
}

}
