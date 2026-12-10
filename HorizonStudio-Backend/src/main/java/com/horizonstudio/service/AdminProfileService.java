package com.horizonstudio.service;

import com.horizonstudio.config.TotpUtil;
import com.horizonstudio.dto.*;
import com.horizonstudio.model.*;
import com.horizonstudio.repository.*;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class AdminProfileService {

    private final AdminProfileRepository profileRepository;
    private final AdminUserRepository userRepository;
    private final AdminPreferencesRepository preferencesRepository;
    private final AdminNotificationPreferencesRepository notificationPreferencesRepository;
    private final AdminSessionRepository sessionRepository;
    private final AdminLoginHistoryRepository loginHistoryRepository;
    private final AdminActivityLogRepository activityLogRepository;
    private final AdminTwoFactorAuthRepository twoFactorAuthRepository;
    private final CloudinaryService cloudinaryService;
    private final PasswordEncoder passwordEncoder;

    public AdminProfileService(
            AdminProfileRepository profileRepository,
            AdminUserRepository userRepository,
            AdminPreferencesRepository preferencesRepository,
            AdminNotificationPreferencesRepository notificationPreferencesRepository,
            AdminSessionRepository sessionRepository,
            AdminLoginHistoryRepository loginHistoryRepository,
            AdminActivityLogRepository activityLogRepository,
            AdminTwoFactorAuthRepository twoFactorAuthRepository,
            CloudinaryService cloudinaryService,
            PasswordEncoder passwordEncoder) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
        this.preferencesRepository = preferencesRepository;
        this.notificationPreferencesRepository = notificationPreferencesRepository;
        this.sessionRepository = sessionRepository;
        this.loginHistoryRepository = loginHistoryRepository;
        this.activityLogRepository = activityLogRepository;
        this.twoFactorAuthRepository = twoFactorAuthRepository;
        this.cloudinaryService = cloudinaryService;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * Get or create profile for authenticated admin
     */
    @Transactional
    public AdminProfileDTO getProfile(String username) {
        AdminProfile profile = profileRepository.findByUsername(username)
                .orElseGet(() -> {
                    AdminProfile p = new AdminProfile(username);
                    p.setFirstName("Horizon");
                    p.setLastName("Admin");
                    p.setDisplayName("Horizon Studio Admin");
                    p.setEmail("admin@horizonstudio-pune.com");
                    p.setPhone("+91 8010790030");
                    p.setDesignation("Super Administrator");
                    p.setDepartment("Executive Management");
                    p.setBio("Leading project execution and property development consultancy across residential and commercial sectors in Pune.");
                    return profileRepository.save(p);
                });

        boolean twoFactorEnabled = twoFactorAuthRepository.findByUsername(username)
                .map(AdminTwoFactorAuth::getIsEnabled)
                .orElse(false);

        List<AdminLoginHistory> history = loginHistoryRepository.findByUsernameOrderByTimestampDesc(username);
        LocalDateTime lastLogin = history.stream()
                .filter(h -> "SUCCESS".equalsIgnoreCase(h.getStatus()))
                .map(AdminLoginHistory::getTimestamp)
                .findFirst()
                .orElse(profile.getCreatedAt());

        return AdminProfileDTO.fromEntity(profile, twoFactorEnabled, lastLogin);
    }

    /**
     * Update personal info
     */
    @Transactional
    public AdminProfileDTO updateProfile(String username, UpdateProfileRequest req, HttpServletRequest servletReq) {
        AdminProfile profile = profileRepository.findByUsername(username)
                .orElseGet(() -> new AdminProfile(username));

        if (req.getFirstName() != null) profile.setFirstName(req.getFirstName().trim());
        if (req.getLastName() != null) profile.setLastName(req.getLastName().trim());
        if (req.getDisplayName() != null) profile.setDisplayName(req.getDisplayName().trim());
        if (req.getEmail() != null) profile.setEmail(req.getEmail().trim());
        if (req.getPhone() != null) profile.setPhone(req.getPhone().trim());
        if (req.getAlternatePhone() != null) profile.setAlternatePhone(req.getAlternatePhone().trim());
        if (req.getDesignation() != null) profile.setDesignation(req.getDesignation().trim());
        if (req.getDepartment() != null) profile.setDepartment(req.getDepartment().trim());
        if (req.getBio() != null) profile.setBio(req.getBio().trim());
        if (req.getDateOfBirth() != null) profile.setDateOfBirth(req.getDateOfBirth());
        if (req.getGender() != null) profile.setGender(req.getGender());
        if (req.getCity() != null) profile.setCity(req.getCity().trim());
        if (req.getState() != null) profile.setState(req.getState().trim());
        if (req.getCountry() != null) profile.setCountry(req.getCountry().trim());
        if (req.getOfficeAddress() != null) profile.setOfficeAddress(req.getOfficeAddress().trim());
        if (req.getWebsite() != null) profile.setWebsite(req.getWebsite().trim());
        if (req.getLinkedinUrl() != null) profile.setLinkedinUrl(req.getLinkedinUrl().trim());
        if (req.getPreferredLanguage() != null) profile.setPreferredLanguage(req.getPreferredLanguage());
        if (req.getTimeZone() != null) profile.setTimeZone(req.getTimeZone());

        profileRepository.save(profile);
        logActivity(username, "UPDATE_PROFILE", "Updated admin personal information & contact details", "PROFILE", String.valueOf(profile.getId()), servletReq, "SUCCESS");

        return getProfile(username);
    }

    /**
     * Update real estate company information
     */
    @Transactional
    public AdminProfileDTO updateCompany(String username, UpdateCompanyRequest req, HttpServletRequest servletReq) {
        AdminProfile profile = profileRepository.findByUsername(username)
                .orElseGet(() -> new AdminProfile(username));

        if (req.getCompanyName() != null) profile.setCompanyName(req.getCompanyName().trim());
        if (req.getCompanyEmail() != null) profile.setCompanyEmail(req.getCompanyEmail().trim());
        if (req.getCompanyPhone() != null) profile.setCompanyPhone(req.getCompanyPhone().trim());
        if (req.getCompanyWebsite() != null) profile.setCompanyWebsite(req.getCompanyWebsite().trim());
        if (req.getReraNumber() != null) profile.setReraNumber(req.getReraNumber().trim());
        if (req.getGstNumber() != null) profile.setGstNumber(req.getGstNumber().trim());
        if (req.getCompanyRegistrationNumber() != null) profile.setCompanyRegistrationNumber(req.getCompanyRegistrationNumber().trim());
        if (req.getCompanyDescription() != null) profile.setCompanyDescription(req.getCompanyDescription().trim());

        profileRepository.save(profile);
        logActivity(username, "UPDATE_COMPANY", "Updated real estate company details & RERA registration", "BUSINESS", String.valueOf(profile.getId()), servletReq, "SUCCESS");

        return getProfile(username);
    }

    /**
     * Upload avatar image to Cloudinary
     */
    @Transactional
    public AdminProfileDTO uploadAvatar(String username, MultipartFile file, HttpServletRequest servletReq) throws IOException {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("Cannot upload empty file");
        }
        String contentType = file.getContentType();
        if (contentType == null || (!contentType.equals("image/jpeg") && !contentType.equals("image/png") && !contentType.equals("image/webp"))) {
            throw new IllegalArgumentException("Invalid image format. Supported formats: JPEG, PNG, WEBP");
        }
        if (file.getSize() > 5 * 1024 * 1024) {
            throw new IllegalArgumentException("Profile photo size must not exceed 5MB");
        }

        Map<String, String> uploadResult = cloudinaryService.upload(file, "profiles");
        AdminProfile profile = profileRepository.findByUsername(username)
                .orElseGet(() -> new AdminProfile(username));

        if (profile.getAvatarPublicId() != null && !profile.getAvatarPublicId().isBlank()) {
            cloudinaryService.delete(profile.getAvatarPublicId());
        }

        profile.setAvatarUrl(uploadResult.get("url"));
        profile.setAvatarPublicId(uploadResult.get("public_id"));
        profileRepository.save(profile);

        logActivity(username, "UPLOAD_AVATAR", "Uploaded new profile picture", "PROFILE", String.valueOf(profile.getId()), servletReq, "SUCCESS");
        return getProfile(username);
    }

    /**
     * Remove avatar photo
     */
    @Transactional
    public AdminProfileDTO removeAvatar(String username, HttpServletRequest servletReq) {
        AdminProfile profile = profileRepository.findByUsername(username)
                .orElseGet(() -> new AdminProfile(username));

        if (profile.getAvatarPublicId() != null && !profile.getAvatarPublicId().isBlank()) {
            cloudinaryService.delete(profile.getAvatarPublicId());
        }

        profile.setAvatarUrl(null);
        profile.setAvatarPublicId(null);
        profileRepository.save(profile);

        logActivity(username, "REMOVE_AVATAR", "Removed profile picture", "PROFILE", String.valueOf(profile.getId()), servletReq, "SUCCESS");
        return getProfile(username);
    }

    /**
     * Change admin password with security checks
     */
    @Transactional(noRollbackFor = IllegalArgumentException.class)
    public void changePassword(String username, ChangePasswordRequest req, HttpServletRequest servletReq) {
        if (!req.getNewPassword().equals(req.getConfirmPassword())) {
            logActivity(username, "CHANGE_PASSWORD", "Password change failed: Passwords do not match", "SECURITY", username, servletReq, "FAILED");
            throw new IllegalArgumentException("New password and confirmation password do not match");
        }
        if (req.getNewPassword().length() < 8) {
            throw new IllegalArgumentException("New password must be at least 8 characters long");
        }

        AdminUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User account not found"));

        if (!passwordEncoder.matches(req.getCurrentPassword(), user.getPassword())) {
            logActivity(username, "CHANGE_PASSWORD", "Password change failed: Incorrect current password", "SECURITY", username, servletReq, "FAILED");
            throw new IllegalArgumentException("Current password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(req.getNewPassword()));
        userRepository.save(user);

        logActivity(username, "CHANGE_PASSWORD", "Successfully changed administrator account password", "SECURITY", username, servletReq, "SUCCESS");
    }

    /**
     * Initiate 2FA setup (returns secret, QR URI, and recovery codes)
     */
    @Transactional
    public TwoFactorDTO.SetupResponse setup2FA(String username, HttpServletRequest servletReq) {
        String secret = TotpUtil.generateSecret();
        List<String> recoveryCodes = TotpUtil.generateRecoveryCodes(8);
        String qrUri = TotpUtil.getOtpAuthUri("Horizon Studio CRM", username, secret);

        AdminTwoFactorAuth auth = twoFactorAuthRepository.findByUsername(username)
                .orElseGet(() -> new AdminTwoFactorAuth(username, secret, false, String.join(",", recoveryCodes)));

        auth.setSecretKey(secret);
        auth.setRecoveryCodes(String.join(",", recoveryCodes));
        // Keep prior enabled status so opening setup doesn't revoke active 2FA before verification
        auth.setIsEnabled(Boolean.TRUE.equals(auth.getIsEnabled()));
        twoFactorAuthRepository.save(auth);

        return new TwoFactorDTO.SetupResponse(secret, qrUri, recoveryCodes);
    }

    /**
     * Verify OTP code and enable 2FA
     */
    @Transactional
    public boolean verify2FA(String username, String code, HttpServletRequest servletReq) {
        AdminTwoFactorAuth auth = twoFactorAuthRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("2FA setup not initiated. Please start setup first."));

        boolean valid = TotpUtil.verifyCode(auth.getSecretKey(), code);
        if (!valid) {
            logActivity(username, "ENABLE_2FA", "Failed 2FA verification attempt: Invalid OTP code", "SECURITY", username, servletReq, "FAILED");
            return false;
        }

        auth.setIsEnabled(true);
        twoFactorAuthRepository.save(auth);

        logActivity(username, "ENABLE_2FA", "Successfully enabled Two-Factor Authentication (TOTP)", "SECURITY", username, servletReq, "SUCCESS");
        return true;
    }

    /**
     * Disable 2FA
     */
    @Transactional
    public boolean disable2FA(String username, String code, HttpServletRequest servletReq) {
        AdminTwoFactorAuth auth = twoFactorAuthRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("2FA is not active on this account"));

        boolean valid = TotpUtil.verifyCode(auth.getSecretKey(), code);
        if (!valid && code != null && auth.getRecoveryCodes() != null) {
            String cleanCode = code.trim().toUpperCase().replaceAll("\\s+", "");
            List<String> codes = new ArrayList<>(Arrays.asList(auth.getRecoveryCodes().split(",")));
            Iterator<String> it = codes.iterator();
            while (it.hasNext()) {
                String rc = it.next().trim().toUpperCase().replaceAll("\\s+", "");
                if (rc.equals(cleanCode) || rc.replace("-", "").equals(cleanCode.replace("-", ""))) {
                    valid = true;
                    it.remove();
                    auth.setRecoveryCodes(String.join(",", codes));
                    break;
                }
            }
        }

        if (!valid) {
            logActivity(username, "DISABLE_2FA", "Failed 2FA disable attempt: Invalid OTP or recovery code", "SECURITY", username, servletReq, "FAILED");
            return false;
        }

        auth.setIsEnabled(false);
        twoFactorAuthRepository.save(auth);

        logActivity(username, "DISABLE_2FA", "Disabled Two-Factor Authentication", "SECURITY", username, servletReq, "SUCCESS");
        return true;
    }

    /**
     * Get 2FA Status
     */
    public TwoFactorDTO.StatusResponse get2FAStatus(String username) {
        return twoFactorAuthRepository.findByUsername(username)
                .map(auth -> new TwoFactorDTO.StatusResponse(
                        auth.getIsEnabled(),
                        auth.getRecoveryCodes() != null ? Arrays.asList(auth.getRecoveryCodes().split(",")) : Collections.emptyList()
                ))
                .orElse(new TwoFactorDTO.StatusResponse(false, Collections.emptyList()));
    }

    /**
     * Active Sessions
     */
    public List<AdminSessionDTO> getActiveSessions(String username, String currentSessionId) {
        List<AdminSession> sessions = sessionRepository.findByUsernameAndIsActiveTrueOrderByLoginTimeDesc(username);
        List<AdminSessionDTO> dtos = new ArrayList<>();
        for (AdminSession s : sessions) {
            boolean isCurrent = currentSessionId != null && currentSessionId.equals(s.getSessionId());
            dtos.add(AdminSessionDTO.fromEntity(s, isCurrent));
        }
        return dtos;
    }

    @Transactional
    public void revokeSession(String username, String sessionId, HttpServletRequest servletReq) {
        sessionRepository.findBySessionId(sessionId).ifPresent(s -> {
            if (s.getUsername().equals(username)) {
                s.setIsActive(false);
                sessionRepository.save(s);
                logActivity(username, "REVOKE_SESSION", "Revoked session: " + s.getDevice() + " (" + s.getBrowser() + ")", "SESSION", sessionId, servletReq, "SUCCESS");
            }
        });
    }

    @Transactional
    public void revokeOtherSessions(String username, String currentSessionId, HttpServletRequest servletReq) {
        if (currentSessionId == null || currentSessionId.isBlank()) {
            throw new IllegalArgumentException("Current session ID must be provided to revoke other sessions");
        }
        List<AdminSession> sessions = sessionRepository.findByUsernameAndIsActiveTrueOrderByLoginTimeDesc(username);
        for (AdminSession s : sessions) {
            if (!currentSessionId.equals(s.getSessionId())) {
                s.setIsActive(false);
                sessionRepository.save(s);
            }
        }
        logActivity(username, "REVOKE_SESSION", "Revoked all other active sessions", "SESSION", "ALL_OTHERS", servletReq, "SUCCESS");
    }

    /**
     * Login History
     */
    public Page<AdminLoginHistory> getLoginHistory(String username, int page, int size) {
        return loginHistoryRepository.findByUsernameOrderByTimestampDesc(username, PageRequest.of(page, size));
    }

    /**
     * Preferences
     */
    public AdminPreferences getPreferences(String username) {
        return preferencesRepository.findByUsername(username)
                .orElseGet(() -> preferencesRepository.save(new AdminPreferences(username)));
    }

    @Transactional
    public AdminPreferences updatePreferences(String username, AdminPreferences req, HttpServletRequest servletReq) {
        AdminPreferences prefs = preferencesRepository.findByUsername(username)
                .orElseGet(() -> new AdminPreferences(username));

        if (req.getTheme() != null) prefs.setTheme(req.getTheme());
        if (req.getLanguage() != null) prefs.setLanguage(req.getLanguage());
        if (req.getTimeZone() != null) prefs.setTimeZone(req.getTimeZone());
        if (req.getDateFormat() != null) prefs.setDateFormat(req.getDateFormat());
        if (req.getTimeFormat() != null) prefs.setTimeFormat(req.getTimeFormat());
        if (req.getCurrency() != null) prefs.setCurrency(req.getCurrency());
        if (req.getDashboardLandingPage() != null) prefs.setDashboardLandingPage(req.getDashboardLandingPage());
        if (req.getSidebarCollapsed() != null) prefs.setSidebarCollapsed(req.getSidebarCollapsed());
        if (req.getTablePageSize() != null) prefs.setTablePageSize(req.getTablePageSize());
        if (req.getNotificationSound() != null) prefs.setNotificationSound(req.getNotificationSound());

        if (req.getDefaultPropertyListingView() != null) prefs.setDefaultPropertyListingView(req.getDefaultPropertyListingView());
        if (req.getDefaultPropertyFilter() != null) prefs.setDefaultPropertyFilter(req.getDefaultPropertyFilter());
        if (req.getDefaultCrmView() != null) prefs.setDefaultCrmView(req.getDefaultCrmView());
        if (req.getDefaultProjectView() != null) prefs.setDefaultProjectView(req.getDefaultProjectView());
        if (req.getPreferredPropertyType() != null) prefs.setPreferredPropertyType(req.getPreferredPropertyType());
        if (req.getDefaultLeadPipelineStage() != null) prefs.setDefaultLeadPipelineStage(req.getDefaultLeadPipelineStage());

        preferencesRepository.save(prefs);
        logActivity(username, "UPDATE_PREFERENCES", "Updated admin workspace personalization & view preferences", "PREFERENCES", username, servletReq, "SUCCESS");
        return prefs;
    }

    /**
     * Notification Preferences
     */
    public AdminNotificationPreferences getNotificationPreferences(String username) {
        return notificationPreferencesRepository.findByUsername(username)
                .orElseGet(() -> notificationPreferencesRepository.save(new AdminNotificationPreferences(username)));
    }

    @Transactional
    public AdminNotificationPreferences updateNotificationPreferences(String username, AdminNotificationPreferences req, HttpServletRequest servletReq) {
        AdminNotificationPreferences n = notificationPreferencesRepository.findByUsername(username)
                .orElseGet(() -> new AdminNotificationPreferences(username));

        // Property
        if (req.getPropCreatedEmail() != null) n.setPropCreatedEmail(req.getPropCreatedEmail());
        if (req.getPropCreatedInApp() != null) n.setPropCreatedInApp(req.getPropCreatedInApp());
        if (req.getPropUpdatedEmail() != null) n.setPropUpdatedEmail(req.getPropUpdatedEmail());
        if (req.getPropUpdatedInApp() != null) n.setPropUpdatedInApp(req.getPropUpdatedInApp());
        if (req.getPropStatusChangedEmail() != null) n.setPropStatusChangedEmail(req.getPropStatusChangedEmail());
        if (req.getPropStatusChangedInApp() != null) n.setPropStatusChangedInApp(req.getPropStatusChangedInApp());
        if (req.getPropInquiryReceivedEmail() != null) n.setPropInquiryReceivedEmail(req.getPropInquiryReceivedEmail());
        if (req.getPropInquiryReceivedInApp() != null) n.setPropInquiryReceivedInApp(req.getPropInquiryReceivedInApp());
        if (req.getPropViewingRequestEmail() != null) n.setPropViewingRequestEmail(req.getPropViewingRequestEmail());
        if (req.getPropViewingRequestInApp() != null) n.setPropViewingRequestInApp(req.getPropViewingRequestInApp());

        // Project
        if (req.getProjNewEmail() != null) n.setProjNewEmail(req.getProjNewEmail());
        if (req.getProjNewInApp() != null) n.setProjNewInApp(req.getProjNewInApp());
        if (req.getProjUpdateEmail() != null) n.setProjUpdateEmail(req.getProjUpdateEmail());
        if (req.getProjUpdateInApp() != null) n.setProjUpdateInApp(req.getProjUpdateInApp());
        if (req.getProjMilestoneEmail() != null) n.setProjMilestoneEmail(req.getProjMilestoneEmail());
        if (req.getProjMilestoneInApp() != null) n.setProjMilestoneInApp(req.getProjMilestoneInApp());
        if (req.getProjDelayEmail() != null) n.setProjDelayEmail(req.getProjDelayEmail());
        if (req.getProjDelayInApp() != null) n.setProjDelayInApp(req.getProjDelayInApp());

        // Lead
        if (req.getLeadNewEmail() != null) n.setLeadNewEmail(req.getLeadNewEmail());
        if (req.getLeadNewInApp() != null) n.setLeadNewInApp(req.getLeadNewInApp());
        if (req.getLeadAssignedEmail() != null) n.setLeadAssignedEmail(req.getLeadAssignedEmail());
        if (req.getLeadAssignedInApp() != null) n.setLeadAssignedInApp(req.getLeadAssignedInApp());
        if (req.getLeadStatusChangedEmail() != null) n.setLeadStatusChangedEmail(req.getLeadStatusChangedEmail());
        if (req.getLeadStatusChangedInApp() != null) n.setLeadStatusChangedInApp(req.getLeadStatusChangedInApp());
        if (req.getLeadFollowupReminderEmail() != null) n.setLeadFollowupReminderEmail(req.getLeadFollowupReminderEmail());
        if (req.getLeadFollowupReminderInApp() != null) n.setLeadFollowupReminderInApp(req.getLeadFollowupReminderInApp());

        // Client
        if (req.getClientNewEmail() != null) n.setClientNewEmail(req.getClientNewEmail());
        if (req.getClientNewInApp() != null) n.setClientNewInApp(req.getClientNewInApp());
        if (req.getClientAppointmentEmail() != null) n.setClientAppointmentEmail(req.getClientAppointmentEmail());
        if (req.getClientAppointmentInApp() != null) n.setClientAppointmentInApp(req.getClientAppointmentInApp());
        if (req.getClientDocUploadedEmail() != null) n.setClientDocUploadedEmail(req.getClientDocUploadedEmail());
        if (req.getClientDocUploadedInApp() != null) n.setClientDocUploadedInApp(req.getClientDocUploadedInApp());

        // Marketing
        if (req.getMarketingTestimonialEmail() != null) n.setMarketingTestimonialEmail(req.getMarketingTestimonialEmail());
        if (req.getMarketingTestimonialInApp() != null) n.setMarketingTestimonialInApp(req.getMarketingTestimonialInApp());
        if (req.getMarketingContactFormEmail() != null) n.setMarketingContactFormEmail(req.getMarketingContactFormEmail());
        if (req.getMarketingContactFormInApp() != null) n.setMarketingContactFormInApp(req.getMarketingContactFormInApp());

        // Security
        if (req.getSecNewLoginEmail() != null) n.setSecNewLoginEmail(req.getSecNewLoginEmail());
        if (req.getSecNewLoginInApp() != null) n.setSecNewLoginInApp(req.getSecNewLoginInApp());
        if (req.getSecPasswordChangedEmail() != null) n.setSecPasswordChangedEmail(req.getSecPasswordChangedEmail());
        if (req.getSecPasswordChangedInApp() != null) n.setSecPasswordChangedInApp(req.getSecPasswordChangedInApp());
        if (req.getSec2FAChangedEmail() != null) n.setSec2FAChangedEmail(req.getSec2FAChangedEmail());
        if (req.getSec2FAChangedInApp() != null) n.setSec2FAChangedInApp(req.getSec2FAChangedInApp());
        if (req.getSecSessionRevokedEmail() != null) n.setSecSessionRevokedEmail(req.getSecSessionRevokedEmail());
        if (req.getSecSessionRevokedInApp() != null) n.setSecSessionRevokedInApp(req.getSecSessionRevokedInApp());
        if (req.getSecSuspiciousLoginEmail() != null) n.setSecSuspiciousLoginEmail(req.getSecSuspiciousLoginEmail());
        if (req.getSecSuspiciousLoginInApp() != null) n.setSecSuspiciousLoginInApp(req.getSecSuspiciousLoginInApp());

        notificationPreferencesRepository.save(n);
        logActivity(username, "UPDATE_NOTIFICATIONS", "Updated real estate notification preferences", "PREFERENCES", username, servletReq, "SUCCESS");
        return n;
    }

    /**
     * Activity Log
     */
    public Page<AdminActivityLog> getActivityLogs(String username, int page, int size) {
        return activityLogRepository.findByUsernameOrderByTimestampDesc(username, PageRequest.of(page, size));
    }

    /**
     * Record activity
     */
    public void logActivity(String username, String action, String description, String entityType, String entityId, HttpServletRequest servletReq, String status) {
        String ip = extractClientIp(servletReq);
        String device = extractClientDevice(servletReq);
        AdminActivityLog log = new AdminActivityLog(username, action, description, entityType, entityId, ip, device, status);
        activityLogRepository.save(log);
    }

    public static String extractClientIp(HttpServletRequest request) {
        if (request == null) return "127.0.0.1";
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isBlank() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("X-Real-IP");
        }
        if (ip == null || ip.isBlank() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        if (ip != null && ip.contains(",")) {
            ip = ip.split(",")[0].trim();
        }
        return ip != null ? ip : "127.0.0.1";
    }

    public static String extractClientDevice(HttpServletRequest request) {
        if (request == null) return "Chrome on Windows";
        String userAgent = request.getHeader("User-Agent");
        if (userAgent == null) return "Unknown Device";

        String browser = "Browser";
        if (userAgent.contains("Edg/")) browser = "Edge";
        else if (userAgent.contains("Chrome/")) browser = "Chrome";
        else if (userAgent.contains("Safari/") && !userAgent.contains("Chrome/")) browser = "Safari";
        else if (userAgent.contains("Firefox/")) browser = "Firefox";

        String os = "Desktop";
        if (userAgent.contains("Windows NT 10.0")) os = "Windows 11/10";
        else if (userAgent.contains("Macintosh")) os = "macOS";
        else if (userAgent.contains("iPhone")) os = "iOS";
        else if (userAgent.contains("Android")) os = "Android";
        else if (userAgent.contains("Linux")) os = "Linux";

        return browser + " on " + os;
    }
}
