
package com.decisionhelper.controller;

import com.decisionhelper.dto.LoginRequest;
import com.decisionhelper.dto.RegisterRequest;
import com.decisionhelper.model.AppUser;
import com.decisionhelper.service.AuthService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    private void setCookie(String token, HttpServletResponse response) {
        ResponseCookie cookie = ResponseCookie.from("dh_session", token)
            .httpOnly(true)
            .secure(false)
            .sameSite("Lax")
            .path("/")
            .maxAge(7 * 24 * 60 * 60)
            .build();

        response.addHeader("Set-Cookie", cookie.toString());
    }

    private String getToken(HttpServletRequest request) {
        if (request.getCookies() == null) return null;

        for (var cookie : request.getCookies()) {
            if ("dh_session".equals(cookie.getName())) {
                return cookie.getValue();
            }
        }
        return null;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(
        @Valid @RequestBody RegisterRequest request,
        HttpServletResponse response
    ) {
        Map<String, Object> result = authService.register(
            request.name(), request.userCode(), request.privateCode()
        );

        setCookie((String) result.get("token"), response);
        result.remove("token");

        return ResponseEntity.ok(result);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
        @Valid @RequestBody LoginRequest request,
        HttpServletResponse response
    ) {
        Map<String, Object> result = authService.login(
            request.userCode(), request.privateCode()
        );

        setCookie((String) result.get("token"), response);
        result.remove("token");

        return ResponseEntity.ok(result);
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(HttpServletRequest request) {
        AppUser user = authService.authenticate(getToken(request));

        return ResponseEntity.ok(Map.of(
            "id", user.getId(),
            "name", user.getName(),
            "userCode", user.getUserCode()
        ));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(
        HttpServletRequest request,
        HttpServletResponse response
    ) {
        authService.logout(getToken(request));

        ResponseCookie cookie = ResponseCookie.from("dh_session", "")
            .httpOnly(true)
            .secure(false)
            .sameSite("Lax")
            .path("/")
            .maxAge(0)
            .build();

        response.addHeader("Set-Cookie", cookie.toString());
        return ResponseEntity.ok(Map.of("message", "Logged out successfully."));
    }
}
