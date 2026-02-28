package com.example.interaction.controller;

import java.util.List;
import java.util.Map;
import com.example.interaction.dto.RatingherboRequest;
import com.example.interaction.model.Ratingherbo;
import com.example.interaction.service.RatingherboService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/raiting-herbo")
@RequiredArgsConstructor
public class RatingherboController {
    private final RatingherboService service;

    @PostMapping
public ResponseEntity<?> crear(@Valid @RequestBody RatingherboRequest request) {
    try {
        return ResponseEntity.ok(service.crearRaiting(request));
    } catch (IllegalStateException e) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(
            Map.of("error", e.getMessage())
        );
    }
}

    @GetMapping("/publicacion/{publicacionId}")
    public List<Ratingherbo> listarPorPublicacion(@PathVariable String publicacionId) {
        return service.listarPorPublicacion(publicacionId);
    }
}
