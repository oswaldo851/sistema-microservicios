package com.mascota.auth_service.service;

import com.mascota.auth_service.entity.RefreshToken;
import com.mascota.auth_service.repository.RefreshTokenRepository;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Optional;
import java.util.UUID;

@Service
public class RefreshTokenService {

    private final RefreshTokenRepository repository;

    public RefreshTokenService(RefreshTokenRepository repository) {
        this.repository = repository;
    }

    public RefreshToken createRefreshToken(Long userId, String device, String ip){

        RefreshToken token = new RefreshToken();

        token.setUserId(userId);
        token.setToken(UUID.randomUUID().toString());
        token.setExpiryDate(Instant.now().plus(7, ChronoUnit.DAYS));
        token.setRevoked(false);
        token.setDevice(device);
        token.setIpAddress(ip);

        return repository.save(token);
    }

    public Optional<RefreshToken> findByToken(String token){
        return repository.findByToken(token);
    }

    public boolean isExpired(RefreshToken token){
        return token.getExpiryDate().isBefore(Instant.now());
    }

    public void revokeToken(RefreshToken token){
        token.setRevoked(true);
        repository.save(token);
    }
    public void revokeByToken(String token){

    RefreshToken refreshToken =
            repository.findByToken(token)
                    .orElseThrow();

    refreshToken.setRevoked(true);

    repository.save(refreshToken);
}
}
