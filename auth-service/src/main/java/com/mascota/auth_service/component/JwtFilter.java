package com.mascota.auth_service.component;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.mascota.auth_service.service.AuthCacheService;

import io.jsonwebtoken.Claims;
import org.springframework.security.core.GrantedAuthority;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private AuthCacheService authCacheService;

    @Override
protected void doFilterInternal(
    HttpServletRequest request,
    HttpServletResponse response,
    FilterChain filterChain
) throws ServletException, IOException {

    String header = request.getHeader("Authorization");

    if (header != null && header.startsWith("Bearer ")) {
        String token = header.substring(7);

        try {

            // 1️⃣ Verificar blacklist
            if (authCacheService.isBlacklisted(token)) {
                throw new RuntimeException("Token revocado");
            }

            // 2️⃣ Verificar si ya está en Redis
            String cachedUser = authCacheService.getToken(token);

            Claims claims;

            if (cachedUser == null) {
                // 3️⃣ Validar JWT
                claims = jwtUtil.getClaims(token);

                // Guardar en Redis con TTL (ejemplo 1 hora)
                long ttl = (claims.getExpiration().getTime() - System.currentTimeMillis()) / 1000;

                authCacheService.saveToken(token, claims.getSubject(), ttl);

            } else {
                claims = jwtUtil.getClaims(token);
            }

            String role = claims.get("role", String.class);

            List<GrantedAuthority> authorities =
                List.of(new SimpleGrantedAuthority(role));

            UsernamePasswordAuthenticationToken auth =
                new UsernamePasswordAuthenticationToken(
                    claims.getSubject(),
                    null,
                    authorities
                );

            SecurityContextHolder.getContext().setAuthentication(auth);

        } catch (Exception e) {
            SecurityContextHolder.clearContext();
        }
    }

    filterChain.doFilter(request, response);
}
}