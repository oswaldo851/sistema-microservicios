package com.oswaldo.citas.service;

import com.oswaldo.citas.entity.Hueseros;
import com.oswaldo.citas.repository.HueserosRepository;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class HueserofrontsService {

    private final HueserosRepository repository;

    public HueserofrontsService(HueserosRepository repository) {
        this.repository = repository;
    }

    public List<Hueseros> listar() {
        return repository.findAll();
    }
}
