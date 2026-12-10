package com.horizonstudio.config;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.SpringApplication;
import org.springframework.mock.env.MockEnvironment;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

class DotenvEnvironmentPostProcessorTest {

    @TempDir
    Path tempDir;

    @Test
    void parseEnvFileHandlesCommentsQuotesAndExport() throws IOException {
        Path envFile = tempDir.resolve(".env");
        Files.writeString(envFile, """
                # Comment line
                
                MYSQL_PASSWORD=secret_pass
                export APP_ADMIN_PASSWORD="Quoted=Pass!"
                CLOUDINARY_API_SECRET='single_quoted'
                INVALID_LINE_WITHOUT_EQUALS
                """);

        Map<String, Object> parsed = DotenvEnvironmentPostProcessor.parseEnvFile(envFile);

        assertEquals("secret_pass", parsed.get("MYSQL_PASSWORD"));
        assertEquals("Quoted=Pass!", parsed.get("APP_ADMIN_PASSWORD"));
        assertEquals("single_quoted", parsed.get("CLOUDINARY_API_SECRET"));
        assertFalse(parsed.containsKey("INVALID_LINE_WITHOUT_EQUALS"));
    }

    @Test
    void postProcessEnvironmentLoadsDotenvIntoEnvironment() {
        MockEnvironment env = new MockEnvironment();
        DotenvEnvironmentPostProcessor processor = new DotenvEnvironmentPostProcessor();

        processor.postProcessEnvironment(env, new SpringApplication());

        // When executed from HorizonStudio-Backend, .env is present and loads credentials
        if (Files.isRegularFile(Path.of(".env")) || Files.isRegularFile(Path.of("HorizonStudio-Backend", ".env"))) {
            assertEquals("horizonstudio", env.getProperty("APP_ADMIN_USERNAME"));
        }
    }
}
