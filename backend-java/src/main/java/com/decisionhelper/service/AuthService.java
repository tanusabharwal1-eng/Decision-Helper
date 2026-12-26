
package com.decisionhelper.service;

import com.decisionhelper.model.AppUser;
import com.decisionhelper.repository.AppUserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.Map;

@Service
public class AuthService {

    private final AppUserRepository repository;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    private final SecureRandom random = new SecureRandom();

    public AuthService(AppUserRepository repository) {
        this.repository = repository;
    }

    public Map<String, Object> register(String name, String userCode, String privateCode) {
        String normalizedCode = userCode.trim().toLowerCase();

        if (repository.existsByUserCode(normalizedCode)) {
            throw new IllegalArgumentException("This user code is already taken.");
        }

        AppUser user = new AppUser();
        user.setName(name.trim());
        user.setUserCode(normalizedCode);
        user.setCodeHash(encoder.encode(privateCode));

        repository.save(user);
        return createSession(user);
    }

    public Map<String, Object> login(String userCode, String privateCode) {
        AppUser user = repository.findByUserCode(
            userCode.trim().toLowerCase()
        ).orElseThrow(() -> new IllegalArgumentException(
            "Invalid user code or private code."
        ));

        if (!encoder.matches(privateCode, user.getCodeHash())) {
            throw new IllegalArgumentException("Invalid user code or private code.");
        }

        return createSession(user);
    }

    private Map<String, Object> createSession(AppUser user) {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);

        String token = Base64.getUrlEncoder()
            .withoutPadding().encodeToString(bytes);

        user.setSessionHash(hash(token));
        user.setSessionExpiry(LocalDateTime.now().plusDays(7));
        repository.save(user);

        return Map.of(
            "token", token,
            "id", user.getId(),
            "name", user.getName(),
            "userCode", user.getUserCode()
        );
    }

    public AppUser authenticate(String token) {
        if (token == null || token.isBlank()) {
            throw new IllegalArgumentException("Please sign in.");
        }

        AppUser user = repository.findBySessionHash(hash(token))
            .orElseThrow(() -> new IllegalArgumentException("Session expired. Please sign in again."));

        if (user.getSessionExpiry() == null ||
            user.getSessionExpiry().isBefore(LocalDateTime.now())) {
            user.setSessionHash(null);
            user.setSessionExpiry(null);
            repository.save(user);
            throw new IllegalArgumentException("Session expired. Please sign in again.");
        }

        return user;
    }

    public void logout(String token) {
        AppUser user = repository.findBySessionHash(hash(token)).orElse(null);
        if (user != null) {
            user.setSessionHash(null);
            user.setSessionExpiry(null);
            repository.save(user);
        }
    }

    private String hash(String value) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                .digest(value.getBytes(StandardCharsets.UTF_8));

            return Base64.getEncoder().encodeToString(digest);
        } catch (Exception ex) {
            throw new IllegalStateException("Session processing failed.");
        }
    }
}
