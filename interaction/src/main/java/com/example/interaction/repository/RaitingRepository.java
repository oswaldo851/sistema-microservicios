package com.example.interaction.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.example.interaction.model.Raiting;

public interface RaitingRepository extends MongoRepository<Raiting, String> {

    List<Raiting> findByPublicacionIdOrderByFechaCreacionDesc(String publicacionId);

    Optional<Raiting> findByPublicacionIdAndAutor(String publicacionId, String autor);
}
