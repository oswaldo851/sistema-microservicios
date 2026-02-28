package com.example.interaction.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "comentarios-herbos")
public class Comentarioherbo {
    @Id
    private String id;

    private String publicacionId; // ID del post

    private String autor;

    private String contenido;

    private Instant fechaCreacion;
}
