package com.oswaldo.citas.service;

import com.oswaldo.citas.dto.BonesetterDTO;
import com.oswaldo.citas.entity.Bonesetters;
import com.oswaldo.citas.repository.BonesettersRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;

@Service
public class BonesettersService {
    private final BonesettersRepository citaRepository;

    public BonesettersService(BonesettersRepository citaRepository) {
        this.citaRepository = citaRepository;
    }

    public Bonesetters save(BonesetterDTO dto) {

    Object principal = SecurityContextHolder
            .getContext()
            .getAuthentication()
            .getPrincipal();

    if (!(principal instanceof Jwt jwt)) {
        throw new RuntimeException("Usuario no autenticado correctamente");
    }

    Long userId = jwt.getClaim("userId");

    if (userId == null) {
        throw new RuntimeException("El token no contiene userId");
    }

    // 🔥 VALIDACIÓN IMPORTANTE
    if (citaRepository.findByUserId(userId).isPresent()) {
        throw new ResponseStatusException(
    HttpStatus.BAD_REQUEST,
    "El usuario ya tiene un perfil registrado"
);

    }

    Bonesetters bonesetter = new Bonesetters();

    bonesetter.setUserId(userId);
    bonesetter.setFirstName(dto.getFirstName());
    bonesetter.setLastName(dto.getLastName());
    bonesetter.setBio(dto.getBio());
    bonesetter.setGender(dto.getGender());
    bonesetter.setState(dto.getState());
    bonesetter.setBirthDate(dto.getBirthDate());
    bonesetter.setExperienceYears(dto.getExperienceYears());
    bonesetter.setAgreement(dto.getAgreement());
    bonesetter.setContactForm(dto.getContactForm());
    bonesetter.setMunicipality(dto.getMunicipality());
    bonesetter.setStatus(dto.getStatus());
    bonesetter.setImage(dto.getImage());

    return citaRepository.save(bonesetter);
}
private Long getUserIdFromToken() {

    Object principal = SecurityContextHolder
            .getContext()
            .getAuthentication()
            .getPrincipal();

    if (!(principal instanceof Jwt jwt)) {
        throw new RuntimeException("Usuario no autenticado correctamente");
    }

    Long userId = jwt.getClaim("userId");

    if (userId == null) {
        throw new RuntimeException("El token no contiene userId");
    }

    return userId;
}

public Bonesetters getMyProfile() {
    Long userId = getUserIdFromToken();
    return citaRepository.findByUserId(userId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
}
}