package com.example.interaction.service;

import com.example.interaction.dto.ComentarioRequest;
import com.example.interaction.model.Comentario;
import com.example.interaction.repository.ComentarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ComentarioService {

    private final ComentarioRepository repository;

    public Comentario crearComentario(ComentarioRequest request) {

        Comentario comentario = Comentario.builder()
                .publicacionId(request.getPublicacionId())
                .autor(request.getAutor())
                .contenido(request.getContenido())
                .fechaCreacion(Instant.now())
                .build();

        return repository.save(comentario);
    }

    public List<Comentario> listarTodos() {
        return repository.findAll();
    }

    public List<Comentario> listarPorPublicacion(String publicacionId) {
        if (publicacionId == null || publicacionId.isBlank()) {
            return List.of(); // 👈 NO explotar
        }
        return repository.findByPublicacionIdOrderByFechaCreacionDesc(publicacionId);
    }

    public void eliminar(String id) {
        repository.deleteById(id);
    }
}