package com.mascota.auth_service.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mascota.auth_service.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    // Buscar por email (ya lo tienes)
    Optional<User> findByEmail(String email);

    // 🔥 Nuevo: Buscar usuarios por status
    List<User> findByStatus(String status);

}

