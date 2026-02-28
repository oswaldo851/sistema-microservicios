package com.oswaldo.citas.service;

import org.springframework.web.multipart.MultipartFile;

public interface StorageService {
    String save(MultipartFile file, String folder);
}
