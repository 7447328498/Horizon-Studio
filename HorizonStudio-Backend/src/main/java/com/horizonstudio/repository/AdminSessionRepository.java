package com.horizonstudio.repository;

import com.horizonstudio.model.AdminSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AdminSessionRepository extends JpaRepository<AdminSession, Long> {
    Optional<AdminSession> findBySessionId(String sessionId);
    List<AdminSession> findByUsernameOrderByLoginTimeDesc(String username);
    List<AdminSession> findByUsernameAndIsActiveTrueOrderByLoginTimeDesc(String username);
}
