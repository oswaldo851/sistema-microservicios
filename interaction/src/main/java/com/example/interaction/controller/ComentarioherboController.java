package com.example.interaction.controller;

import lombok.RequiredArgsConstructor;
import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.example.interaction.dto.ComentarioherboRequest;
import com.example.interaction.model.Comentarioherbo;
import com.example.interaction.service.ComentarioherboSevice;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/comentario-herbo")
@RequiredArgsConstructor
public class ComentarioherboController {

    private final ComentarioherboSevice service;

    @PostMapping
    public Comentarioherbo crear(@Valid @RequestBody ComentarioherboRequest request) {
        return service.crearComentario(request);
    }

    @GetMapping
    public List<Comentarioherbo> listarTodos() {
        return service.listarTodos();
    }

    @GetMapping("/publicacion/{publicacionId}")
    public List<Comentarioherbo> listarPorPublicacion(@PathVariable String publicacionId) {
        return service.listarPorPublicacion(publicacionId);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable String id) {
        service.eliminar(id);
    }
}