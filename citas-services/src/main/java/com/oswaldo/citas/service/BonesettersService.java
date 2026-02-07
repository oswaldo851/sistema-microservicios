package com.oswaldo.citas.service;

import com.oswaldo.citas.entity.Bonesetters;
import com.oswaldo.citas.repository.BonesettersRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BonesettersService {
    private final BonesettersRepository citaRepository;

    public BonesettersService(BonesettersRepository citaRepository) {
        this.citaRepository = citaRepository;
    }

    public List<Bonesetters> listar() {
        return citaRepository.findAll();
    }

    public Bonesetters guardar(Bonesetters cita) {
        return citaRepository.save(cita);
    }
}
