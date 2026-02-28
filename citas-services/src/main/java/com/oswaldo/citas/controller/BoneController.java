package com.oswaldo.citas.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.oswaldo.citas.service.StorageService;

import java.util.Map;

@RestController
@RequestMapping("/images")
public class BoneController {

    private final StorageService storageService;

    public BoneController(StorageService storageService) {
        this.storageService = storageService;
    }

    @PostMapping
public ResponseEntity<Map<String, String>> bone(@RequestParam("file") MultipartFile file) {
    String filename = storageService.save(file, "images"); // Solo guarda el nombre o la ruta relativa
    // Como Nginx sirve las imágenes en /bones/, devolvemos esa base
    return ResponseEntity.ok(Map.of("url", "/images/" + filename));
}
}
