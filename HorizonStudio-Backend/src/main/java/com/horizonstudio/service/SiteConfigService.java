package com.horizonstudio.service;

import com.horizonstudio.model.SiteConfig;
import com.horizonstudio.repository.SiteConfigRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class SiteConfigService {

    private final SiteConfigRepository siteConfigRepository;
    private final CloudinaryService cloudinaryService;

    public SiteConfigService(SiteConfigRepository siteConfigRepository, CloudinaryService cloudinaryService) {
        this.siteConfigRepository = siteConfigRepository;
        this.cloudinaryService = cloudinaryService;
    }

    public Map<String, String> getAllConfig() {
        List<SiteConfig> all = siteConfigRepository.findAll();
        Map<String, String> map = new java.util.LinkedHashMap<>();
        all.forEach(c -> map.put(c.getConfigKey(), c.getConfigValue()));
        return map;
    }

    public String getValue(String key) {
        return siteConfigRepository.findByConfigKey(key)
                .map(SiteConfig::getConfigValue)
                .orElse(null);
    }

    public void setValue(String key, String value) {
        SiteConfig config = siteConfigRepository.findByConfigKey(key)
                .orElse(new SiteConfig(key, value));
        config.setConfigValue(value);
        siteConfigRepository.save(config);
    }

    public void saveAll(Map<String, String> configMap) {
        if (configMap == null || configMap.isEmpty()) return;

        if (configMap.containsKey("homeVideo.url")) {
            String previousUrl = getValue("homeVideo.url");
            String nextUrl = configMap.get("homeVideo.url");
            String normalizedPrev = previousUrl == null ? "" : previousUrl.trim();
            String normalizedNext = nextUrl == null ? "" : nextUrl.trim();

            if (!normalizedNext.equals(normalizedPrev)) {
                String oldPublicId = getValue("homeVideo.publicId");
                if (oldPublicId != null && !oldPublicId.isBlank()) {
                    cloudinaryService.deleteVideo(oldPublicId.trim());
                }
                deleteKey("homeVideo.publicId");
            }
        }

        configMap.forEach((key, value) -> setValue(key, value != null ? value : ""));
    }

    public void deleteKey(String key) {
        if (siteConfigRepository.existsById(key)) {
            siteConfigRepository.deleteById(key);
        }
    }

    public void deleteHomeVideo() {
        String publicId = getValue("homeVideo.publicId");
        if (publicId != null && !publicId.isBlank()) {
            cloudinaryService.deleteVideo(publicId.trim());
        }
        deleteKey("homeVideo.url");
        deleteKey("homeVideo.title");
        deleteKey("homeVideo.description");
        deleteKey("homeVideo.publicId");
    }
}
