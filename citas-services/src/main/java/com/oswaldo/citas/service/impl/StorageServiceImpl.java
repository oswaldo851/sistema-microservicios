package com.oswaldo.citas.service.impl;

import com.oswaldo.citas.service.StorageService;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class StorageServiceImpl implements StorageService {

    @Override
    public String save(MultipartFile file, String folder) {
        try {
            Path root = Paths.get("/app/" + folder);

            if (!Files.exists(root)) {
                Files.createDirectories(root);
            }

            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path destination = root.resolve(filename);

            Files.copy(file.getInputStream(), destination);

            return filename;

        } catch (IOException e) {
            throw new RuntimeException("Error al guardar archivo", e);
        }
    }
}



