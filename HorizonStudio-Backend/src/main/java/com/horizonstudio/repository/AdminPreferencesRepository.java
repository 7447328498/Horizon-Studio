package com.horizonstudio.repository;

import com.horizonstudio.model.AdminPreferences;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AdminPreferencesRepository extends JpaRepository<AdminPreferences, Long> {
    Optional<AdminPreferences> findByUsername(String username);
}
