package com.horizonstudio.dto;

import java.util.List;

public class TwoFactorDTO {

    public static class SetupResponse {
        private String secretKey;
        private String qrCodeUri;
        private List<String> recoveryCodes;

        public SetupResponse() {}

        public SetupResponse(String secretKey, String qrCodeUri, List<String> recoveryCodes) {
            this.secretKey = secretKey;
            this.qrCodeUri = qrCodeUri;
            this.recoveryCodes = recoveryCodes;
        }

        public String getSecretKey() { return secretKey; }
        public void setSecretKey(String secretKey) { this.secretKey = secretKey; }

        public String getQrCodeUri() { return qrCodeUri; }
        public void setQrCodeUri(String qrCodeUri) { this.qrCodeUri = qrCodeUri; }

        public List<String> getRecoveryCodes() { return recoveryCodes; }
        public void setRecoveryCodes(List<String> recoveryCodes) { this.recoveryCodes = recoveryCodes; }
    }

    public static class VerifyRequest {
        private String code;

        public VerifyRequest() {}
        public VerifyRequest(String code) { this.code = code; }

        public String getCode() { return code; }
        public void setCode(String code) { this.code = code; }
    }

    public static class StatusResponse {
        private boolean enabled;
        private List<String> recoveryCodes;

        public StatusResponse() {}
        public StatusResponse(boolean enabled, List<String> recoveryCodes) {
            this.enabled = enabled;
            this.recoveryCodes = recoveryCodes;
        }

        public boolean isEnabled() { return enabled; }
        public void setEnabled(boolean enabled) { this.enabled = enabled; }

        public List<String> getRecoveryCodes() { return recoveryCodes; }
        public void setRecoveryCodes(List<String> recoveryCodes) { this.recoveryCodes = recoveryCodes; }
    }
}
