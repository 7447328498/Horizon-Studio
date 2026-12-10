package com.horizonstudio.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "admin_preferences")
public class AdminPreferences {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    private String theme = "SYSTEM"; // LIGHT, DARK, SYSTEM
    private String language = "en"; // en, mr, hi
    private String timeZone = "Asia/Kolkata";
    private String dateFormat = "DD/MM/YYYY";
    private String timeFormat = "12h"; // 12h, 24h
    private String currency = "INR";
    private String dashboardLandingPage = "overview";
    private Boolean sidebarCollapsed = false;
    private Integer tablePageSize = 10;
    private Boolean notificationSound = true;

    // Real estate specific preferences
    private String defaultPropertyListingView = "grid"; // grid, list
    private String defaultPropertyFilter = "ALL"; // ALL, AVAILABLE, SOLD, UPCOMING
    private String defaultCrmView = "list"; // pipeline, list
    private String defaultProjectView = "grid"; // grid, table
    private String preferredPropertyType = "ALL"; // ALL, RESIDENTIAL, COMMERCIAL, INDUSTRIAL, PLOT
    private String defaultLeadPipelineStage = "ALL"; // ALL, NEW, CONTACTED, QUALIFIED, CONVERTED

    private LocalDateTime updatedAt = LocalDateTime.now();

    public AdminPreferences() {}

    public AdminPreferences(String username) {
        this.username = username;
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getTheme() { return theme; }
    public void setTheme(String theme) { this.theme = theme; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getTimeZone() { return timeZone; }
    public void setTimeZone(String timeZone) { this.timeZone = timeZone; }

    public String getDateFormat() { return dateFormat; }
    public void setDateFormat(String dateFormat) { this.dateFormat = dateFormat; }

    public String getTimeFormat() { return timeFormat; }
    public void setTimeFormat(String timeFormat) { this.timeFormat = timeFormat; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public String getDashboardLandingPage() { return dashboardLandingPage; }
    public void setDashboardLandingPage(String dashboardLandingPage) { this.dashboardLandingPage = dashboardLandingPage; }

    public Boolean getSidebarCollapsed() { return sidebarCollapsed; }
    public void setSidebarCollapsed(Boolean sidebarCollapsed) { this.sidebarCollapsed = sidebarCollapsed; }

    public Integer getTablePageSize() { return tablePageSize; }
    public void setTablePageSize(Integer tablePageSize) { this.tablePageSize = tablePageSize; }

    public Boolean getNotificationSound() { return notificationSound; }
    public void setNotificationSound(Boolean notificationSound) { this.notificationSound = notificationSound; }

    public String getDefaultPropertyListingView() { return defaultPropertyListingView; }
    public void setDefaultPropertyListingView(String defaultPropertyListingView) { this.defaultPropertyListingView = defaultPropertyListingView; }

    public String getDefaultPropertyFilter() { return defaultPropertyFilter; }
    public void setDefaultPropertyFilter(String defaultPropertyFilter) { this.defaultPropertyFilter = defaultPropertyFilter; }

    public String getDefaultCrmView() { return defaultCrmView; }
    public void setDefaultCrmView(String defaultCrmView) { this.defaultCrmView = defaultCrmView; }

    public String getDefaultProjectView() { return defaultProjectView; }
    public void setDefaultProjectView(String defaultProjectView) { this.defaultProjectView = defaultProjectView; }

    public String getPreferredPropertyType() { return preferredPropertyType; }
    public void setPreferredPropertyType(String preferredPropertyType) { this.preferredPropertyType = preferredPropertyType; }

    public String getDefaultLeadPipelineStage() { return defaultLeadPipelineStage; }
    public void setDefaultLeadPipelineStage(String defaultLeadPipelineStage) { this.defaultLeadPipelineStage = defaultLeadPipelineStage; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
