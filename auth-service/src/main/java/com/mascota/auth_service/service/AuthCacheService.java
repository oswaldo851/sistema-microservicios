package com.mascota.auth_service.service;

import java.util.concurrent.TimeUnit;

import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

@Service
public class AuthCacheService {

    private final RedisTemplate<String, Object> redisTemplate;

    public AuthCacheService(RedisTemplate<String, Object> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    public void saveToken(String token, Object data, long ttlSeconds) {
        redisTemplate.opsForValue()
                .set("auth:token:" + token, data, ttlSeconds, TimeUnit.SECONDS);
    }

    public Object getToken(String token) {
        return redisTemplate.opsForValue()
                .get("auth:token:" + token);
    }

    public void blacklistToken(String token, long ttlSeconds) {
        redisTemplate.opsForValue()
                .set("auth:blacklist:" + token, true, ttlSeconds, TimeUnit.SECONDS);
    }

    public boolean isBlacklisted(String token) {
        return Boolean.TRUE.equals(
                redisTemplate.hasKey("auth:blacklist:" + token)
        );
    }
}
