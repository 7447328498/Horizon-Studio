package com.horizonstudio.controller;

import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.service.CloudinaryService;
import com.horizonstudio.service.SiteConfigService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/config")
public class SiteConfigController {

    private final SiteConfigService siteConfigService;
    private final CloudinaryService cloudinaryService;

    public SiteConfigController(SiteConfigService siteConfigService, CloudinaryService cloudinaryService) {
        this.siteConfigService = siteConfigService;
        this.cloudinaryService = cloudinaryService;
    }

    /** GET /api/config  — public: returns all key-value config (hero, about, contact) */
    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, String>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(siteConfigService.getAllConfig()));
    }

    /** GET /api/config/{key}  — public */
    @GetMapping("/{key}")
    public ResponseEntity<ApiResponse<String>> getByKey(@PathVariable String key) {
        return ResponseEntity.ok(ApiResponse.success(siteConfigService.getValue(key)));
    }

    /** PUT /api/config  — admin only: save multiple keys at once */
    @PutMapping
    public ResponseEntity<ApiResponse<Void>> saveAll(@RequestBody Map<String, String> config) {
        siteConfigService.saveAll(config);
        return ResponseEntity.ok(ApiResponse.success("Config updated", null));
    }

    /** PUT /api/config/{key}  — admin only: save single key */
    @PutMapping("/{key}")
    public ResponseEntity<ApiResponse<Void>> saveOne(
            @PathVariable String key,
            @RequestBody Map<String, String> body) {
        siteConfigService.setValue(key, body.get("value"));
        return ResponseEntity.ok(ApiResponse.success("Config updated", null));
    }

    /** POST /api/config/upload-hero-slide — admin: Cloudinary image upload for hero background slides. */
    @PostMapping(value = "/upload-hero-slide", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadHeroSlide(
            @RequestParam("file") MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select an image file to upload.");
        }
        String contentType = file.getContentType();
        if (contentType != null && !contentType.toLowerCase().startsWith("image/")) {
            throw new IllegalArgumentException("Invalid file type. Please upload an image file.");
        }
        Map<String, String> result = cloudinaryService.upload(file, "hero-slides");
        return ResponseEntity.ok(ApiResponse.success("Slide image uploaded", result));
    }

    /** POST /api/config/upload-home-video — admin: Cloudinary video upload; returns URL for {@code homeVideo.url}. */
    @PostMapping(value = "/upload-home-video", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadHomeVideo(
            @RequestParam("file") MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select a video file to upload.");
        }
        String contentType = file.getContentType();
        if (contentType != null && !contentType.toLowerCase().startsWith("video/")) {
            throw new IllegalArgumentException("Invalid file type. Please upload a video file.");
        }

        String oldPublicId = siteConfigService.getValue("homeVideo.publicId");
        Map<String, String> result = cloudinaryService.uploadVideo(file, "home-video");
        String newPublicId = result.get("public_id");

        siteConfigService.setValue("homeVideo.url", result.get("url"));
        siteConfigService.setValue("homeVideo.publicId", newPublicId);

        if (oldPublicId != null && !oldPublicId.isBlank() && !oldPublicId.trim().equals(newPublicId)) {
            cloudinaryService.deleteVideo(oldPublicId.trim());
        }
        return ResponseEntity.ok(ApiResponse.success("Video uploaded", result));
    }

    /** DELETE /api/config/home-video — admin: remove featured home video from config */
    @DeleteMapping("/home-video")
    public ResponseEntity<ApiResponse<Void>> deleteHomeVideo() {
        siteConfigService.deleteHomeVideo();
        return ResponseEntity.ok(ApiResponse.success("Featured video deleted successfully", null));
    }

    /** DELETE /api/config/{key} — admin: delete single config key */
    @DeleteMapping("/{key}")
    public ResponseEntity<ApiResponse<Void>> deleteOne(@PathVariable String key) {
        siteConfigService.deleteKey(key);
        return ResponseEntity.ok(ApiResponse.success("Config key deleted", null));
    }
}
