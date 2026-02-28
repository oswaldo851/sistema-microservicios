package com.oswaldo.citas.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.oswaldo.citas.dto.HueserofrontResponseDTO;
import com.oswaldo.citas.service.HueserofrontsService;

import java.util.List;

@RestController
@RequestMapping("/visitante")
public class HueserofrontController {

    private final HueserofrontsService hueseroService;

    public HueserofrontController(HueserofrontsService hueseroService) {
        this.hueseroService = hueseroService;
    }

    @GetMapping
public List<HueserofrontResponseDTO> listar() {

    return hueseroService.listar().stream()
        .map(h -> new HueserofrontResponseDTO(
            h.getId(),
            h.getName(),
            h.getNameci(),
            h.getTopic(),
            h.getCause(),
            h.getSimp(),
            h.getSolution(),
            h.getStatus(),
            h.getImage()
        ))
        .toList();
}
}
