package com.oswaldo.citas.service;

import com.oswaldo.citas.dto.HueseroDTO;
import com.oswaldo.citas.entity.Hueseros;
import com.oswaldo.citas.repository.HueserosRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HueserosService {

    private final HueserosRepository repository;

    public HueserosService(HueserosRepository repository) {
        this.repository = repository;
    }

    public Hueseros save(HueseroDTO dto) {
        Hueseros huesero = new Hueseros();

        huesero.setName(dto.getName());
        huesero.setNameci(dto.getNameci());
        huesero.setTopic(dto.getTopic());
        huesero.setCause(dto.getCause());
        huesero.setSimp(dto.getSimp());
        huesero.setSolution(dto.getSolution());
        huesero.setStatus(dto.getStatus());
        huesero.setImage(dto.getImage()); // ← URL de la imagen

        return repository.save(huesero);
    }

    public List<Hueseros> listar() {
        return repository.findAll();
    }
}

