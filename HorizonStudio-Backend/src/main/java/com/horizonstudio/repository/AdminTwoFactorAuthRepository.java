package com.horizonstudio.repository;

import com.horizonstudio.model.AdminTwoFactorAuth;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AdminTwoFactorAuthRepository extends JpaRepository<AdminTwoFactorAuth, Long> {
    Optional<AdminTwoFactorAuth> findByUsername(String username);
}
