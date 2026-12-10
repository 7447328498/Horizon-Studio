package com.horizonstudio.controller;

import com.horizonstudio.config.JwtUtil;
import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.dto.AuthDTO;
import com.horizonstudio.model.AdminLoginHistory;
import com.horizonstudio.model.AdminSession;
import com.horizonstudio.model.AdminUser;
import com.horizonstudio.repository.AdminLoginHistoryRepository;
import com.horizonstudio.repository.AdminSessionRepository;
import com.horizonstudio.repository.AdminUserRepository;
import com.horizonstudio.service.AdminProfileService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final JwtUtil jwtUtil;
    private final AdminUserRepository adminUserRepository;
    private final AdminSessionRepository sessionRepository;
    private final AdminLoginHistoryRepository loginHistoryRepository;
    private final PasswordEncoder passwordEncoder;

    @org.springframework.beans.factory.annotation.Value("${app.admin.password:}")
    private String defaultAdminPassword;

    public AuthController(
            JwtUtil jwtUtil,
            AdminUserRepository adminUserRepository,
            AdminSessionRepository sessionRepository,
            AdminLoginHistoryRepository loginHistoryRepository,
            PasswordEncoder passwordEncoder) {
        this.jwtUtil = jwtUtil;
        this.adminUserRepository = adminUserRepository;
        this.sessionRepository = sessionRepository;
        this.loginHistoryRepository = loginHistoryRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * POST /api/auth/login
     * Body: { "username": "admin", "password": "<APP_ADMIN_PASSWORD>" }
     * Returns JWT token and session ID on success.
     */
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthDTO.LoginResponse>> login(
            @Valid @RequestBody AuthDTO.LoginRequest request,
            HttpServletRequest servletReq) {

        String username = request.getUsername() != null ? request.getUsername().trim() : "";
        Optional<AdminUser> adminUserOpt = adminUserRepository.findByUsername(username);
        if (adminUserOpt.isEmpty() && !username.isEmpty()) {
            adminUserOpt = adminUserRepository.findByUsername(username.toLowerCase());
        }

        boolean passwordMatches = adminUserOpt.isPresent() && passwordEncoder.matches(request.getPassword(), adminUserOpt.get().getPassword());

        // Handle initial bootstrap / fallback admin credentials from app.admin.password (.env)
        if (!passwordMatches && ("admin".equalsIgnoreCase(username) || "horizonstudio".equalsIgnoreCase(username))) {
            if (defaultAdminPassword != null && !defaultAdminPassword.isBlank()
                    && defaultAdminPassword.equals(request.getPassword())) {
                AdminUser user = adminUserOpt.orElseGet(() -> new AdminUser(username.toLowerCase(), ""));
                user.setUsername(username.toLowerCase());
                user.setPassword(passwordEncoder.encode(request.getPassword()));
                adminUserRepository.save(user);
                adminUserOpt = Optional.of(user);
                passwordMatches = true;
            }
        }

        String ip = AdminProfileService.extractClientIp(servletReq);
        String device = AdminProfileService.extractClientDevice(servletReq);

        if (!passwordMatches || adminUserOpt.isEmpty()) {
            loginHistoryRepository.save(new AdminLoginHistory(
                    username, ip, device, "Browser", "Desktop", "Pune, Maharashtra, India", "FAILED", "PASSWORD", "Invalid username or password"
            ));

            return ResponseEntity.status(401)
                    .body(ApiResponse.error("Invalid username or password"));
        }

        String canonicalUsername = adminUserOpt.get().getUsername();
        String token = jwtUtil.generateToken(canonicalUsername);
        String sessionId = UUID.randomUUID().toString();

        // Create active session
        AdminSession session = new AdminSession(sessionId, canonicalUsername, device, "Chrome/Edge", "Windows/Desktop", ip, "Pune, Maharashtra, India");
        sessionRepository.save(session);

        // Record successful login history
        loginHistoryRepository.save(new AdminLoginHistory(
                canonicalUsername, ip, device, "Browser", "Desktop", "Pune, Maharashtra, India", "SUCCESS", "PASSWORD", null
        ));

        return ResponseEntity.ok(ApiResponse.success(
                "Login successful",
                new AuthDTO.LoginResponse(token, canonicalUsername, "Welcome back!", sessionId)
        ));
    }

    /**
     * GET /api/auth/me  (protected - verify token is valid)
     */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<String>> me(
            org.springframework.security.core.Authentication auth) {
        return ResponseEntity.ok(ApiResponse.success(
                "Authenticated as: " + auth.getName()
        ));
    }
}
