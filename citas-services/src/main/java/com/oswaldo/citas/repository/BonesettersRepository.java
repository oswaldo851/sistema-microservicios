package com.oswaldo.citas.repository;

import com.oswaldo.citas.entity.Bonesetters;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface BonesettersRepository extends JpaRepository<Bonesetters, Long> {
    Optional<Bonesetters> findByUserId(Long userId);
}
