package com.horizonstudio.config;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.ByteBuffer;
import java.security.GeneralSecurityException;
import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.List;

public class TotpUtil {

    private static final String BASE32_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    private static final int SECRET_BYTES = 20; // 160 bits standard
    private static final int TIME_STEP_SECONDS = 30;

    /**
     * Generates a cryptographically random Base32 TOTP secret.
     */
    public static String generateSecret() {
        SecureRandom random = new SecureRandom();
        byte[] bytes = new byte[SECRET_BYTES];
        random.nextBytes(bytes);
        return encodeBase32(bytes);
    }

    /**
     * Generates standard 8-character alphanumeric recovery codes.
     */
    public static List<String> generateRecoveryCodes(int count) {
        SecureRandom random = new SecureRandom();
        String chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        List<String> codes = new ArrayList<>();
        for (int i = 0; i < count; i++) {
            StringBuilder sb = new StringBuilder();
            for (int j = 0; j < 8; j++) {
                sb.append(chars.charAt(random.nextInt(chars.length())));
            }
            codes.add(sb.substring(0, 4) + "-" + sb.substring(4));
        }
        return codes;
    }

    /**
     * Generates the otpauth:// URI for authenticator QR code generation.
     */
    public static String getOtpAuthUri(String issuer, String accountName, String secret) {
        return String.format("otpauth://totp/%s:%s?secret=%s&issuer=%s&algorithm=SHA1&digits=6&period=30",
                encodeUriComponent(issuer),
                encodeUriComponent(accountName),
                secret,
                encodeUriComponent(issuer));
    }

    /**
     * Validates a 6-digit TOTP code against the secret allowing a +/- 1 step window.
     */
    public static boolean verifyCode(String secret, String inputCode) {
        if (secret == null || inputCode == null) return false;
        String cleanCode = inputCode.replaceAll("\\s+", "");
        if (!cleanCode.matches("\\d{6}")) return false;

        long currentWindow = System.currentTimeMillis() / 1000L / TIME_STEP_SECONDS;
        byte[] keyBytes = decodeBase32(secret);

        for (int i = -1; i <= 1; i++) {
            long window = currentWindow + i;
            String calculated = generateTOTP(keyBytes, window);
            if (calculated.equals(cleanCode)) {
                return true;
            }
        }
        return false;
    }

    private static String generateTOTP(byte[] key, long timeWindow) {
        try {
            byte[] data = ByteBuffer.allocate(8).putLong(timeWindow).array();
            Mac mac = Mac.getInstance("HmacSHA1");
            mac.init(new SecretKeySpec(key, "HmacSHA1"));
            byte[] hash = mac.doFinal(data);

            int offset = hash[hash.length - 1] & 0xF;
            int binary = ((hash[offset] & 0x7F) << 24)
                    | ((hash[offset + 1] & 0xFF) << 16)
                    | ((hash[offset + 2] & 0xFF) << 8)
                    | (hash[offset + 3] & 0xFF);

            int otp = binary % 1_000_000;
            return String.format("%06d", otp);
        } catch (GeneralSecurityException e) {
            throw new RuntimeException("TOTP calculation failed", e);
        }
    }

    private static String encodeBase32(byte[] data) {
        StringBuilder sb = new StringBuilder((data.length * 8 + 4) / 5);
        int val = 0, bits = 0;
        for (byte b : data) {
            val = (val << 8) | (b & 0xFF);
            bits += 8;
            while (bits >= 5) {
                bits -= 5;
                sb.append(BASE32_CHARS.charAt((val >> bits) & 0x1F));
            }
        }
        if (bits > 0) {
            sb.append(BASE32_CHARS.charAt((val << (5 - bits)) & 0x1F));
        }
        return sb.toString();
    }

    private static byte[] decodeBase32(String base32) {
        String clean = base32.toUpperCase().replaceAll("[^A-Z2-7]", "");
        int bytes = (clean.length() * 5) / 8;
        byte[] result = new byte[bytes];
        int val = 0, bits = 0, index = 0;
        for (int i = 0; i < clean.length(); i++) {
            char c = clean.charAt(i);
            int charVal = BASE32_CHARS.indexOf(c);
            if (charVal < 0) continue;
            val = (val << 5) | charVal;
            bits += 5;
            if (bits >= 8) {
                bits -= 8;
                if (index < bytes) {
                    result[index++] = (byte) ((val >> bits) & 0xFF);
                }
            }
        }
        return result;
    }

    private static String encodeUriComponent(String s) {
        try {
            return java.net.URLEncoder.encode(s, java.nio.charset.StandardCharsets.UTF_8.toString()).replace("+", "%20");
        } catch (Exception e) {
            return s;
        }
    }
}
