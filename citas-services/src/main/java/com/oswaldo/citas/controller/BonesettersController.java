package com.oswaldo.citas.controller;

import com.oswaldo.citas.dto.BonesetterDTO;
import com.oswaldo.citas.dto.BonesetterResponseDTO;
import com.oswaldo.citas.entity.Bonesetters;
import com.oswaldo.citas.service.BonesettersService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/bonesetter")
public class BonesettersController {
    private final BonesettersService bonesetterService;

    public BonesettersController(BonesettersService bonesetterService) {
        this.bonesetterService = bonesetterService;
    }

    @GetMapping("/me")
public ResponseEntity<BonesetterResponseDTO> myProfile() {

    Bonesetters b = bonesetterService.getMyProfile();

    BonesetterResponseDTO dto = new BonesetterResponseDTO(
            b.getId(),
            b.getImage(),
            b.getFirstName(),
            b.getLastName(),
            b.getBio(),
            b.getGender(),
            b.getState(),
            b.getBirthDate(),
            b.getExperienceYears(),
            b.getAgreement(),
            b.getContactForm(),
            b.getMunicipality(),
            b.getStatus()
    );

    return ResponseEntity.ok(dto);
}


    @PostMapping
    public ResponseEntity<?> create(@RequestBody BonesetterDTO dto) {
        bonesetterService.save(dto);
        return ResponseEntity.ok().build();
    }
}
