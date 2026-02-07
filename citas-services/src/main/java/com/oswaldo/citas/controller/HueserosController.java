package com.oswaldo.citas.controller;

import com.oswaldo.citas.dto.HueseroDTO;
import com.oswaldo.citas.dto.HueseroResponseDTO;
import com.oswaldo.citas.service.HueserosService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/hueseros")
public class HueserosController {

    private final HueserosService hueseroService;

    public HueserosController(HueserosService hueseroService) {
        this.hueseroService = hueseroService;
    }

    @GetMapping
public List<HueseroResponseDTO> listar() {
    return hueseroService.listar().stream()
        .map(h -> new HueseroResponseDTO(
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

    @PostMapping
    public ResponseEntity<?> create(@RequestBody HueseroDTO dto) {
        hueseroService.save(dto);
        return ResponseEntity.ok().build();
    }
}





