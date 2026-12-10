package com.horizonstudio.dto;

import com.horizonstudio.model.AdminProfile;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

public class AdminProfileDTO {

    private Long id;
    private String username;
    private String firstName;
    private String lastName;
    private String displayName;
    private String email;
    private Boolean emailVerified;
    private String phone;
    private String alternatePhone;
    private String avatarUrl;
    private String avatarPublicId;
    private String designation;
    private String department;
    private String role;
    private String bio;
    private String dateOfBirth;
    private String gender;
    private String city;
    private String state;
    private String country;
    private String officeAddress;
    private String website;
    private String linkedinUrl;
    private String preferredLanguage;
    private String timeZone;
    private String accountStatus;

    // Company / Business Info
    private String companyName;
    private String companyEmail;
    private String companyPhone;
    private String companyWebsite;
    private String reraNumber;
    private String gstNumber;
    private String companyRegistrationNumber;
    private String companyDescription;

    // Meta & Computed
    private int profileCompletionPercentage;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime lastLogin;

    // RBAC & Permissions Breakdown
    private List<String> roles;
    private Map<String, List<String>> permissions;

    // 2FA status
    private Boolean twoFactorEnabled;

    public AdminProfileDTO() {}

    public static AdminProfileDTO fromEntity(AdminProfile p, Boolean twoFactorEnabled, LocalDateTime lastLogin) {
        AdminProfileDTO dto = new AdminProfileDTO();
        dto.id = p.getId();
        dto.username = p.getUsername();
        dto.firstName = p.getFirstName();
        dto.lastName = p.getLastName();
        dto.displayName = p.getDisplayName() != null ? p.getDisplayName() : p.getUsername();
        dto.email = p.getEmail();
        dto.emailVerified = p.getEmailVerified() != null ? p.getEmailVerified() : true;
        dto.phone = p.getPhone();
        dto.alternatePhone = p.getAlternatePhone();
        dto.avatarUrl = p.getAvatarUrl();
        dto.avatarPublicId = p.getAvatarPublicId();
        dto.designation = p.getDesignation() != null ? p.getDesignation() : "Super Administrator";
        dto.department = p.getDepartment() != null ? p.getDepartment() : "Executive Management";
        dto.role = p.getRole() != null ? p.getRole() : "SUPER_ADMIN";
        dto.bio = p.getBio();
        dto.dateOfBirth = p.getDateOfBirth();
        dto.gender = p.getGender();
        dto.city = p.getCity();
        dto.state = p.getState();
        dto.country = p.getCountry();
        dto.officeAddress = p.getOfficeAddress();
        dto.website = p.getWebsite();
        dto.linkedinUrl = p.getLinkedinUrl();
        dto.preferredLanguage = p.getPreferredLanguage();
        dto.timeZone = p.getTimeZone();
        dto.accountStatus = p.getAccountStatus() != null ? p.getAccountStatus() : "ACTIVE";

        dto.companyName = p.getCompanyName();
        dto.companyEmail = p.getCompanyEmail();
        dto.companyPhone = p.getCompanyPhone();
        dto.companyWebsite = p.getCompanyWebsite();
        dto.reraNumber = p.getReraNumber();
        dto.gstNumber = p.getGstNumber();
        dto.companyRegistrationNumber = p.getCompanyRegistrationNumber();
        dto.companyDescription = p.getCompanyDescription();

        dto.createdAt = p.getCreatedAt();
        dto.updatedAt = p.getUpdatedAt();
        dto.lastLogin = lastLogin;
        dto.twoFactorEnabled = twoFactorEnabled != null ? twoFactorEnabled : false;

        // Calculate profile completion percentage
        int totalFields = 15;
        int completed = 0;
        if (p.getFirstName() != null && !p.getFirstName().isBlank()) completed++;
        if (p.getLastName() != null && !p.getLastName().isBlank()) completed++;
        if (p.getEmail() != null && !p.getEmail().isBlank()) completed++;
        if (p.getPhone() != null && !p.getPhone().isBlank()) completed++;
        if (p.getAvatarUrl() != null && !p.getAvatarUrl().isBlank()) completed++;
        if (p.getDesignation() != null && !p.getDesignation().isBlank()) completed++;
        if (p.getDepartment() != null && !p.getDepartment().isBlank()) completed++;
        if (p.getBio() != null && !p.getBio().isBlank()) completed++;
        if (p.getCity() != null && !p.getCity().isBlank()) completed++;
        if (p.getOfficeAddress() != null && !p.getOfficeAddress().isBlank()) completed++;
        if (p.getWebsite() != null && !p.getWebsite().isBlank()) completed++;
        if (p.getLinkedinUrl() != null && !p.getLinkedinUrl().isBlank()) completed++;
        if (p.getReraNumber() != null && !p.getReraNumber().isBlank()) completed++;
        if (p.getGstNumber() != null && !p.getGstNumber().isBlank()) completed++;
        if (twoFactorEnabled != null && twoFactorEnabled) completed++;

        dto.profileCompletionPercentage = (int) Math.round(((double) completed / totalFields) * 100);

        dto.roles = List.of("ROLE_ADMIN", "SUPER_ADMIN", "REAL_ESTATE_DIRECTOR");
        dto.permissions = Map.of(
            "Properties", List.of("View properties", "Create properties", "Edit properties", "Delete properties", "Publish/unpublish properties", "Manage property media"),
            "Projects", List.of("View projects", "Create projects", "Edit projects", "Delete projects", "Manage construction status", "Manage milestones"),
            "Leads & Enquiries", List.of("View leads", "Create leads", "Assign leads", "Update lead status", "Manage follow-ups", "Export enquiry leads"),
            "Clients", List.of("View clients", "Create clients", "Edit client profiles", "Manage appointments", "Manage client KYC & documents"),
            "Marketing", List.of("Manage testimonials", "Manage blogs", "Manage gallery showcase", "Manage website metadata"),
            "Finance", List.of("View payment records", "Manage project budgets", "Generate tax invoices", "View financial reports"),
            "Administration", List.of("Manage system users", "Role & Permission configuration", "View audit trails", "System security configuration")
        );

        return dto;
    }

    public Long getId() { return id; }
    public String getUsername() { return username; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getDisplayName() { return displayName; }
    public String getEmail() { return email; }
    public Boolean getEmailVerified() { return emailVerified; }
    public String getPhone() { return phone; }
    public String getAlternatePhone() { return alternatePhone; }
    public String getAvatarUrl() { return avatarUrl; }
    public String getAvatarPublicId() { return avatarPublicId; }
    public String getDesignation() { return designation; }
    public String getDepartment() { return department; }
    public String getRole() { return role; }
    public String getBio() { return bio; }
    public String getDateOfBirth() { return dateOfBirth; }
    public String getGender() { return gender; }
    public String getCity() { return city; }
    public String getState() { return state; }
    public String getCountry() { return country; }
    public String getOfficeAddress() { return officeAddress; }
    public String getWebsite() { return website; }
    public String getLinkedinUrl() { return linkedinUrl; }
    public String getPreferredLanguage() { return preferredLanguage; }
    public String getTimeZone() { return timeZone; }
    public String getAccountStatus() { return accountStatus; }
    public String getCompanyName() { return companyName; }
    public String getCompanyEmail() { return companyEmail; }
    public String getCompanyPhone() { return companyPhone; }
    public String getCompanyWebsite() { return companyWebsite; }
    public String getReraNumber() { return reraNumber; }
    public String getGstNumber() { return gstNumber; }
    public String getCompanyRegistrationNumber() { return companyRegistrationNumber; }
    public String getCompanyDescription() { return companyDescription; }
    public int getProfileCompletionPercentage() { return profileCompletionPercentage; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public LocalDateTime getLastLogin() { return lastLogin; }
    public List<String> getRoles() { return roles; }
    public Map<String, List<String>> getPermissions() { return permissions; }
    public Boolean getTwoFactorEnabled() { return twoFactorEnabled; }
}
