package com.horizonstudio.dto;

import com.horizonstudio.model.AdminSession;
import java.time.LocalDateTime;

public class AdminSessionDTO {

    private Long id;
    private String sessionId;
    private String device;
    private String browser;
    private String os;
    private String ipAddress;
    private String location;
    private LocalDateTime loginTime;
    private LocalDateTime lastActivity;
    private Boolean isActive;
    private Boolean isCurrent;

    public AdminSessionDTO() {}

    public static AdminSessionDTO fromEntity(AdminSession s, boolean isCurrent) {
        AdminSessionDTO dto = new AdminSessionDTO();
        dto.id = s.getId();
        dto.sessionId = s.getSessionId();
        dto.device = s.getDevice();
        dto.browser = s.getBrowser();
        dto.os = s.getOs();
        dto.ipAddress = s.getIpAddress();
        dto.location = s.getLocation();
        dto.loginTime = s.getLoginTime();
        dto.lastActivity = s.getLastActivity();
        dto.isActive = s.getIsActive();
        dto.isCurrent = isCurrent;
        return dto;
    }

    public Long getId() { return id; }
    public String getSessionId() { return sessionId; }
    public String getDevice() { return device; }
    public String getBrowser() { return browser; }
    public String getOs() { return os; }
    public String getIpAddress() { return ipAddress; }
    public String getLocation() { return location; }
    public LocalDateTime getLoginTime() { return loginTime; }
    public LocalDateTime getLastActivity() { return lastActivity; }
    public Boolean getIsActive() { return isActive; }
    public Boolean getIsCurrent() { return isCurrent; }
}
