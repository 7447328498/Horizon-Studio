package com.horizonstudio.repository;

import com.horizonstudio.model.AdminNotificationPreferences;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AdminNotificationPreferencesRepository extends JpaRepository<AdminNotificationPreferences, Long> {
    Optional<AdminNotificationPreferences> findByUsername(String username);
}
