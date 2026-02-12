package com.oswaldo.citas.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.oswaldo.citas.entity.Bonesetters;
import com.oswaldo.citas.service.BonesettersService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bonesetter")
@CrossOrigin(origins = "*")
public class BonesettersController {
    private final BonesettersService citaService;

    public BonesettersController(BonesettersService citaService) {
        this.citaService = citaService;
    }

    @GetMapping
    public List<Bonesetters> listar() {
        return citaService.listar();
    }

    @PostMapping
    public Bonesetters crear(@RequestBody Bonesetters cita) {
        return citaService.guardar(cita);
    }
}
