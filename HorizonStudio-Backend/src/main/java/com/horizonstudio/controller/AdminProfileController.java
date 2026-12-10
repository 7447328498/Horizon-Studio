package com.horizonstudio.controller;

import com.horizonstudio.dto.*;
import com.horizonstudio.model.AdminActivityLog;
import com.horizonstudio.model.AdminLoginHistory;
import com.horizonstudio.model.AdminNotificationPreferences;
import com.horizonstudio.model.AdminPreferences;
import com.horizonstudio.service.AdminProfileService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin/profile")
public class AdminProfileController {

    private final AdminProfileService profileService;

    public AdminProfileController(AdminProfileService profileService) {
        this.profileService = profileService;
    }

    /**
     * GET /api/admin/profile - Get authenticated admin profile
     */
    @GetMapping
    public ResponseEntity<ApiResponse<AdminProfileDTO>> getProfile(Authentication auth) {
        String username = auth.getName();
        AdminProfileDTO profile = profileService.getProfile(username);
        return ResponseEntity.ok(ApiResponse.success("Profile fetched successfully", profile));
    }

    /**
     * PUT /api/admin/profile - Update personal information
     */
    @PutMapping
    public ResponseEntity<ApiResponse<AdminProfileDTO>> updateProfile(
            Authentication auth,
            @Valid @RequestBody UpdateProfileRequest req,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        AdminProfileDTO updated = profileService.updateProfile(username, req, servletReq);
        return ResponseEntity.ok(ApiResponse.success("Personal information updated successfully", updated));
    }

    /**
     * PUT /api/admin/profile/company - Update company / real estate business information
     */
    @PutMapping("/company")
    public ResponseEntity<ApiResponse<AdminProfileDTO>> updateCompany(
            Authentication auth,
            @Valid @RequestBody UpdateCompanyRequest req,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        AdminProfileDTO updated = profileService.updateCompany(username, req, servletReq);
        return ResponseEntity.ok(ApiResponse.success("Company information updated successfully", updated));
    }

    /**
     * POST /api/admin/profile/avatar - Upload profile photo
     */
    @PostMapping("/avatar")
    public ResponseEntity<ApiResponse<AdminProfileDTO>> uploadAvatar(
            Authentication auth,
            @RequestParam("avatar") MultipartFile file,
            HttpServletRequest servletReq) throws IOException {
        String username = auth.getName();
        AdminProfileDTO updated = profileService.uploadAvatar(username, file, servletReq);
        return ResponseEntity.ok(ApiResponse.success("Profile photo updated successfully", updated));
    }

    /**
     * DELETE /api/admin/profile/avatar - Remove profile photo
     */
    @DeleteMapping("/avatar")
    public ResponseEntity<ApiResponse<AdminProfileDTO>> removeAvatar(
            Authentication auth,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        AdminProfileDTO updated = profileService.removeAvatar(username, servletReq);
        return ResponseEntity.ok(ApiResponse.success("Profile photo removed successfully", updated));
    }

    /**
     * POST /api/admin/profile/change-password - Change admin account password
     */
    @PostMapping("/change-password")
    public ResponseEntity<ApiResponse<String>> changePassword(
            Authentication auth,
            @Valid @RequestBody ChangePasswordRequest req,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        profileService.changePassword(username, req, servletReq);
        return ResponseEntity.ok(ApiResponse.success("Password changed successfully", "Password has been updated"));
    }

    /**
     * 2FA Endpoints
     */
    @GetMapping("/2fa/setup")
    public ResponseEntity<ApiResponse<TwoFactorDTO.SetupResponse>> setup2FA(
            Authentication auth,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        TwoFactorDTO.SetupResponse response = profileService.setup2FA(username, servletReq);
        return ResponseEntity.ok(ApiResponse.success("2FA setup initiated", response));
    }

    @PostMapping("/2fa/verify")
    public ResponseEntity<ApiResponse<Boolean>> verify2FA(
            Authentication auth,
            @RequestBody TwoFactorDTO.VerifyRequest req,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        boolean verified = profileService.verify2FA(username, req.getCode(), servletReq);
        if (!verified) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Invalid verification code. Please check and try again."));
        }
        return ResponseEntity.ok(ApiResponse.success("Two-Factor Authentication enabled successfully", true));
    }

    @PostMapping("/2fa/disable")
    public ResponseEntity<ApiResponse<Boolean>> disable2FA(
            Authentication auth,
            @RequestBody TwoFactorDTO.VerifyRequest req,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        boolean disabled = profileService.disable2FA(username, req.getCode(), servletReq);
        if (!disabled) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Invalid OTP or recovery code"));
        }
        return ResponseEntity.ok(ApiResponse.success("Two-Factor Authentication disabled", false));
    }

    @GetMapping("/2fa/status")
    public ResponseEntity<ApiResponse<TwoFactorDTO.StatusResponse>> get2FAStatus(Authentication auth) {
        String username = auth.getName();
        return ResponseEntity.ok(ApiResponse.success("2FA status retrieved", profileService.get2FAStatus(username)));
    }

    /**
     * Sessions Endpoints
     */
    @GetMapping("/sessions")
    public ResponseEntity<ApiResponse<List<AdminSessionDTO>>> getSessions(
            Authentication auth,
            @RequestHeader(value = "X-Session-Id", required = false) String currentSessionId) {
        String username = auth.getName();
        List<AdminSessionDTO> sessions = profileService.getActiveSessions(username, currentSessionId);
        return ResponseEntity.ok(ApiResponse.success("Active sessions fetched", sessions));
    }

    @PostMapping("/sessions/revoke")
    public ResponseEntity<ApiResponse<String>> revokeSession(
            Authentication auth,
            @RequestBody Map<String, String> body,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        String sessionId = body.get("sessionId");
        profileService.revokeSession(username, sessionId, servletReq);
        return ResponseEntity.ok(ApiResponse.success("Session revoked successfully", sessionId));
    }

    @PostMapping("/sessions/revoke-others")
    public ResponseEntity<ApiResponse<String>> revokeOtherSessions(
            Authentication auth,
            @RequestHeader(value = "X-Session-Id", required = false) String currentSessionId,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        profileService.revokeOtherSessions(username, currentSessionId, servletReq);
        return ResponseEntity.ok(ApiResponse.success("All other sessions revoked successfully", "DONE"));
    }

    /**
     * Login History
     */
    @GetMapping("/login-history")
    public ResponseEntity<ApiResponse<Page<AdminLoginHistory>>> getLoginHistory(
            Authentication auth,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        String username = auth.getName();
        Page<AdminLoginHistory> history = profileService.getLoginHistory(username, page, size);
        return ResponseEntity.ok(ApiResponse.success("Login history fetched", history));
    }

    /**
     * Preferences & Personalization
     */
    @GetMapping("/preferences")
    public ResponseEntity<ApiResponse<AdminPreferences>> getPreferences(Authentication auth) {
        String username = auth.getName();
        return ResponseEntity.ok(ApiResponse.success("Preferences fetched", profileService.getPreferences(username)));
    }

    @PutMapping("/preferences")
    public ResponseEntity<ApiResponse<AdminPreferences>> updatePreferences(
            Authentication auth,
            @RequestBody AdminPreferences req,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        AdminPreferences updated = profileService.updatePreferences(username, req, servletReq);
        return ResponseEntity.ok(ApiResponse.success("Preferences updated successfully", updated));
    }

    /**
     * Real Estate Notification Preferences
     */
    @GetMapping("/notifications")
    public ResponseEntity<ApiResponse<AdminNotificationPreferences>> getNotificationPreferences(Authentication auth) {
        String username = auth.getName();
        return ResponseEntity.ok(ApiResponse.success("Notification preferences fetched", profileService.getNotificationPreferences(username)));
    }

    @PutMapping("/notifications")
    public ResponseEntity<ApiResponse<AdminNotificationPreferences>> updateNotificationPreferences(
            Authentication auth,
            @RequestBody AdminNotificationPreferences req,
            HttpServletRequest servletReq) {
        String username = auth.getName();
        AdminNotificationPreferences updated = profileService.updateNotificationPreferences(username, req, servletReq);
        return ResponseEntity.ok(ApiResponse.success("Notification preferences updated successfully", updated));
    }

    /**
     * Activity Logs
     */
    @GetMapping("/activity-logs")
    public ResponseEntity<ApiResponse<Page<AdminActivityLog>>> getActivityLogs(
            Authentication auth,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "15") int size) {
        String username = auth.getName();
        Page<AdminActivityLog> logs = profileService.getActivityLogs(username, page, size);
        return ResponseEntity.ok(ApiResponse.success("Activity logs fetched", logs));
    }
}
