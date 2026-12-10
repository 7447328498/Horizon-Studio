package com.horizonstudio.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "admin_activity_logs")
public class AdminActivityLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String username;

    @Column(nullable = false)
    private String action; // UPDATE_PROFILE, CHANGE_PASSWORD, ENABLE_2FA, DISABLE_2FA, UPDATE_PREFERENCES, UPDATE_NOTIFICATIONS, REVOKE_SESSION, UPLOAD_AVATAR, REMOVE_AVATAR, UPDATE_COMPANY

    @Column(length = 1000)
    private String description;

    private String entityType; // PROFILE, SECURITY, SESSION, PREFERENCES, BUSINESS
    private String entityId;
    private String ipAddress;
    private String device;
    private String status = "SUCCESS"; // SUCCESS, FAILED
    private LocalDateTime timestamp = LocalDateTime.now();

    public AdminActivityLog() {}

    public AdminActivityLog(String username, String action, String description, String entityType, String entityId, String ipAddress, String device, String status) {
        this.username = username;
        this.action = action;
        this.description = description;
        this.entityType = entityType;
        this.entityId = entityId;
        this.ipAddress = ipAddress;
        this.device = device;
        this.status = status != null ? status : "SUCCESS";
        this.timestamp = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getEntityType() { return entityType; }
    public void setEntityType(String entityType) { this.entityType = entityType; }

    public String getEntityId() { return entityId; }
    public void setEntityId(String entityId) { this.entityId = entityId; }

    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }

    public String getDevice() { return device; }
    public void setDevice(String device) { this.device = device; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
