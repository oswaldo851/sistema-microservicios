package com.example.interaction.controller;

import java.util.List;
import java.util.Map;

import com.example.interaction.dto.RaitingRequest;
import com.example.interaction.model.Raiting;
import com.example.interaction.service.RaitingService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/raiting")
@RequiredArgsConstructor
public class RaitingController {
    private final RaitingService service;

    @PostMapping
public ResponseEntity<?> crear(@Valid @RequestBody RaitingRequest request) {
    try {
        return ResponseEntity.ok(service.crearRaiting(request));
    } catch (IllegalStateException e) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(
            Map.of("error", e.getMessage())
        );
    }
}

    @GetMapping("/publicacion/{publicacionId}")
    public List<Raiting> listarPorPublicacion(@PathVariable String publicacionId) {
        return service.listarPorPublicacion(publicacionId);
    }
}
