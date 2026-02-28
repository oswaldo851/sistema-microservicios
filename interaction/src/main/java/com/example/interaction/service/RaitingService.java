package com.example.interaction.service;

import java.time.Instant;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.example.interaction.dto.RaitingRequest;
import com.example.interaction.model.Raiting;
import com.example.interaction.repository.RaitingRepository;
import java.time.Duration;

@Service
@RequiredArgsConstructor
public class RaitingService {

    private static final long HORAS_BLOQUEO = 30;

    private final RaitingRepository repository;

    public Raiting crearRaiting(RaitingRequest request) {

        Instant ahora = Instant.now();

        // 🔍 Buscar si ya existe rating del autor en esa publicación
        return repository
            .findByPublicacionIdAndAutor(
                request.getPublicacionId(),
                request.getAutor()
            )
            .map(existing -> {

                long horasPasadas = Duration
                    .between(existing.getFechaCreacion(), ahora)
                    .toHours();

                // ⛔ Aún no puede cambiar
                if (horasPasadas < HORAS_BLOQUEO) {
                    throw new IllegalStateException(
                        "Solo puedes cambiar tu calificación después de "
                        + HORAS_BLOQUEO + " horas"
                    );
                }

                // 🔄 ACTUALIZAR
                existing.setRating(request.getRating());
                existing.setFechaCreacion(ahora);

                return repository.save(existing);
            })
            // 🆕 CREAR NUEVA
            .orElseGet(() -> {
                Raiting nuevo = Raiting.builder()
                    .publicacionId(request.getPublicacionId())
                    .autor(request.getAutor())
                    .rating(request.getRating())
                    .fechaCreacion(ahora)
                    .build();

                return repository.save(nuevo);
            });
    }

    public List<Raiting> listarPorPublicacion(String publicacionId) {
        if (publicacionId == null || publicacionId.isBlank()) {
            return List.of();
        }
        return repository.findByPublicacionIdOrderByFechaCreacionDesc(publicacionId);
    }

}