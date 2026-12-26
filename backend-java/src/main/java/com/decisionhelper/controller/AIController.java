package com.decisionhelper.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClientException;

import com.decisionhelper.dto.PossibilityRequest;
import com.decisionhelper.service.AIIntegrationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:5173")
public class AIController {

    private final AIIntegrationService aiIntegrationService;

    public AIController(AIIntegrationService aiIntegrationService) {
        this.aiIntegrationService = aiIntegrationService;
    }

    @PostMapping("/possibilities")
    public ResponseEntity<?> generatePossibilities(
            @Valid @RequestBody PossibilityRequest request) {

        try {
            return ResponseEntity.ok(
                    aiIntegrationService.generatePossibilities(request)
            );

        } catch (RestClientException e) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of(
                            "success", false,
                            "message", "Python AI service is unavailable. Please try again."
                    ));
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of(
                            "success", false,
                            "message", "Python AI service returned an invalid response."
                    ));
        }
    }
}