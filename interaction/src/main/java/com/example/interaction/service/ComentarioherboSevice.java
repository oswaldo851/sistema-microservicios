package com.example.interaction.service;

import java.time.Instant;
import java.util.List;

import com.example.interaction.dto.ComentarioherboRequest;
import com.example.interaction.model.Comentarioherbo;
import com.example.interaction.repository.ComentarioherboRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ComentarioherboSevice {
    private final ComentarioherboRepository repository;

    public Comentarioherbo crearComentario(ComentarioherboRequest request) {

        Comentarioherbo comentario = Comentarioherbo.builder()
                .publicacionId(request.getPublicacionId())
                .autor(request.getAutor())
                .contenido(request.getContenido())
                .fechaCreacion(Instant.now())
                .build();

        return repository.save(comentario);
    }

    public List<Comentarioherbo> listarTodos() {
        return repository.findAll();
    }

    public List<Comentarioherbo> listarPorPublicacion(String publicacionId) {
        if (publicacionId == null || publicacionId.isBlank()) {
            return List.of(); // 👈 NO explotar
        }
        return repository.findByPublicacionIdOrderByFechaCreacionDesc(publicacionId);
    }

    public void eliminar(String id) {
        repository.deleteById(id);
    }
}
