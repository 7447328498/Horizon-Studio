package com.horizonstudio.repository;

import com.horizonstudio.model.AdminActivityLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdminActivityLogRepository extends JpaRepository<AdminActivityLog, Long> {
    List<AdminActivityLog> findByUsernameOrderByTimestampDesc(String username);
    Page<AdminActivityLog> findByUsernameOrderByTimestampDesc(String username, Pageable pageable);
}
