package com.example.interaction.controller;

import com.example.interaction.dto.ComentarioRequest;
import com.example.interaction.model.Comentario;
import com.example.interaction.service.ComentarioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/comentario")
@RequiredArgsConstructor
public class ComentarioController {

    private final ComentarioService service;

    @PostMapping
    public Comentario crear(@Valid @RequestBody ComentarioRequest request) {
        return service.crearComentario(request);
    }

    @GetMapping
    public List<Comentario> listarTodos() {
        return service.listarTodos();
    }

    @GetMapping("/publicacion/{publicacionId}")
    public List<Comentario> listarPorPublicacion(@PathVariable String publicacionId) {
        return service.listarPorPublicacion(publicacionId);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable String id) {
        service.eliminar(id);
    }
}
