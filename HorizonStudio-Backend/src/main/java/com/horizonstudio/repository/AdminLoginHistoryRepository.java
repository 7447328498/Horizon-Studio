package com.horizonstudio.repository;

import com.horizonstudio.model.AdminLoginHistory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdminLoginHistoryRepository extends JpaRepository<AdminLoginHistory, Long> {
    List<AdminLoginHistory> findByUsernameOrderByTimestampDesc(String username);
    Page<AdminLoginHistory> findByUsernameOrderByTimestampDesc(String username, Pageable pageable);
}
