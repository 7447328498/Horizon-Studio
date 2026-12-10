package com.horizonstudio.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "admin_login_history")
public class AdminLoginHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String username;

    private String ipAddress;
    private String device;
    private String browser;
    private String os;
    private String location = "Pune, Maharashtra, India";

    @Column(nullable = false)
    private String status; // SUCCESS, FAILED

    private String authMethod = "PASSWORD"; // PASSWORD, PASSWORD+2FA, SESSION_RESTORE
    private String failureReason;
    private LocalDateTime timestamp = LocalDateTime.now();

    public AdminLoginHistory() {}

    public AdminLoginHistory(String username, String ipAddress, String device, String browser, String os, String location, String status, String authMethod, String failureReason) {
        this.username = username;
        this.ipAddress = ipAddress;
        this.device = device;
        this.browser = browser;
        this.os = os;
        if (location != null && !location.isBlank()) {
            this.location = location;
        }
        this.status = status;
        this.authMethod = authMethod != null ? authMethod : "PASSWORD";
        this.failureReason = failureReason;
        this.timestamp = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }

    public String getDevice() { return device; }
    public void setDevice(String device) { this.device = device; }

    public String getBrowser() { return browser; }
    public void setBrowser(String browser) { this.browser = browser; }

    public String getOs() { return os; }
    public void setOs(String os) { this.os = os; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAuthMethod() { return authMethod; }
    public void setAuthMethod(String authMethod) { this.authMethod = authMethod; }

    public String getFailureReason() { return failureReason; }
    public void setFailureReason(String failureReason) { this.failureReason = failureReason; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
