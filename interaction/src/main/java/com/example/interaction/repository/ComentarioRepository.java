package com.example.interaction.repository;

import com.example.interaction.model.Comentario;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ComentarioRepository extends MongoRepository<Comentario, String> {

    List<Comentario> findByPublicacionIdOrderByFechaCreacionDesc(String publicacionId);
}
