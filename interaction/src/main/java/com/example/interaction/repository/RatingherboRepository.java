package com.example.interaction.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.example.interaction.model.Ratingherbo;

public interface RatingherboRepository extends MongoRepository<Ratingherbo, String>{
    List<Ratingherbo> findByPublicacionIdOrderByFechaCreacionDesc(String publicacionId);

    Optional<Ratingherbo> findByPublicacionIdAndAutor(String publicacionId, String autor);
}
