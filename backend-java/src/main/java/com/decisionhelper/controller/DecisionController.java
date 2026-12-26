
package com.decisionhelper.controller;

import java.util.List;
import java.util.Optional;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.decisionhelper.dto.CreateDecisionRequest;
import com.decisionhelper.dto.UpdateDecisionRequest;
import com.decisionhelper.model.AppUser;
import com.decisionhelper.model.Decision;
import com.decisionhelper.service.AuthService;
import com.decisionhelper.service.DecisionService;

@RestController
@RequestMapping("/api/decisions")
public class DecisionController {

    private final DecisionService decisionService;
    private final AuthService authService;

    public DecisionController(
            DecisionService decisionService,
            AuthService authService) {
        this.decisionService = decisionService;
        this.authService = authService;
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

    private AppUser getCurrentUser(HttpServletRequest request) {
        return authService.authenticate(getToken(request));
    }

    @PostMapping
    public ResponseEntity<Decision> createDecision(
            @Valid @RequestBody CreateDecisionRequest request,
            HttpServletRequest httpRequest) {

        AppUser user = getCurrentUser(httpRequest);

        Decision decision = new Decision(
                request.getTitle(),
                request.getDescription(),
                request.getDecisionType()
        );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(decisionService.createDecision(decision, user));
    }

    @GetMapping
    public ResponseEntity<Page<Decision>> getAllDecisions(
            HttpServletRequest request) {

        AppUser user = getCurrentUser(request);

        Pageable pageable = PageRequest.of(
                0, 100,
                Sort.by("createdAt").descending()
        );

        return ResponseEntity.ok(
                decisionService.getAllDecisions(user, pageable));
    }

    @GetMapping("/page")
    public ResponseEntity<?> getPaginatedDecisions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction,
            HttpServletRequest request) {

        if (page < 0 || size < 1 || size > 100 ||
                !List.of("createdAt", "title", "id").contains(sortBy) ||
                !(direction.equalsIgnoreCase("asc") ||
                  direction.equalsIgnoreCase("desc"))) {
            return ResponseEntity.badRequest().build();
        }

        AppUser user = getCurrentUser(request);

        Sort sort = direction.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        return ResponseEntity.ok(
                decisionService.getAllDecisions(user, pageable));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<?> getDecisionsByType(
            @PathVariable String type,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            HttpServletRequest request) {

        if (!type.equalsIgnoreCase("PERSONAL") &&
                !type.equalsIgnoreCase("PROFESSIONAL")) {
            return ResponseEntity.badRequest().build();
        }

        if (page < 0 || size < 1 || size > 100) {
            return ResponseEntity.badRequest().build();
        }

        AppUser user = getCurrentUser(request);

        Pageable pageable = PageRequest.of(
                page, size,
                Sort.by("createdAt").descending()
        );

        return ResponseEntity.ok(
                decisionService.getDecisionsByType(
                        type, user, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Decision> getDecisionById(
            @PathVariable Long id,
            HttpServletRequest request) {

        AppUser user = getCurrentUser(request);

        Optional<Decision> decision =
                decisionService.getDecisionById(id, user);

        return decision.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Decision> updateDecision(
            @PathVariable Long id,
            @Valid @RequestBody UpdateDecisionRequest request,
            HttpServletRequest httpRequest) {

        AppUser user = getCurrentUser(httpRequest);

        Decision updated = new Decision(
                request.getTitle(),
                request.getDescription(),
                request.getDecisionType()
        );

        return decisionService.updateDecision(id, updated, user)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDecision(
            @PathVariable Long id,
            HttpServletRequest request) {

        AppUser user = getCurrentUser(request);

        if (!decisionService.deleteDecision(id, user)) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}