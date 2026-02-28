package com.oswaldo.citas.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.oswaldo.citas.service.StorageService;

import java.util.Map;

@RestController
@RequestMapping("/uploads")
public class UploadController {

    private final StorageService storageService;

    public UploadController(StorageService storageService) {
        this.storageService = storageService;
    }

    @PostMapping
public ResponseEntity<Map<String, String>> upload(@RequestParam("file") MultipartFile file) {
    String filename = storageService.save(file, "uploads"); // Solo guarda el nombre o la ruta relativa
    // Como Nginx sirve las imágenes en /uploads/, devolvemos esa base
    return ResponseEntity.ok(Map.of("url", "/uploads/" + filename));
}
}
