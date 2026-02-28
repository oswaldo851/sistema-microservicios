package com.example.interaction.dto;

import jakarta.validation.constraints.NotBlank;

import lombok.Data;

@Data
public class ComentarioherboRequest {
    @NotBlank
    private String publicacionId;

    @NotBlank
    private String autor;

    @NotBlank
    private String contenido;
}
