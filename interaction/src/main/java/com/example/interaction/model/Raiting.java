package com.example.interaction.model;

import java.time.Instant;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "raitings")
public class Raiting {
    @Id
    private String id;

    private String publicacionId; // ID del post

    private String autor;

    private Integer rating;

    private Instant fechaCreacion;
}
