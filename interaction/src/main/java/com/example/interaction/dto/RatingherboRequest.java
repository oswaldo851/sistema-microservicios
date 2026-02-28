package com.example.interaction.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import lombok.Data;

@Data
public class RatingherboRequest {
    @NotBlank
    private String publicacionId;

    @NotBlank
    private String autor;

    @Min(1)
    @Max(10)
    private Integer rating; // ⭐
}
