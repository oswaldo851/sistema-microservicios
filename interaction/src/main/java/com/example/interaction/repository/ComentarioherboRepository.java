package com.example.interaction.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.interaction.model.Comentarioherbo;

public interface ComentarioherboRepository extends MongoRepository<Comentarioherbo, String>{
    List<Comentarioherbo> findByPublicacionIdOrderByFechaCreacionDesc(String publicacionId);
}
