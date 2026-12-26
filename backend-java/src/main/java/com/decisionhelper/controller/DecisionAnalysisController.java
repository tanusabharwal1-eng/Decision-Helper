package com.decisionhelper.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.decisionhelper.dto.AnalysisRequest;
import com.decisionhelper.service.DecisionAnalysisService;

@RestController
@RequestMapping("/api/analysis")
public class DecisionAnalysisController {

    private final DecisionAnalysisService analysisService;

    public DecisionAnalysisController(
            DecisionAnalysisService analysisService) {
        this.analysisService = analysisService;
    }

    @PostMapping
    public ResponseEntity<?> analyze(
            @RequestBody AnalysisRequest request) {

        try {
            Map<String, Object> result =
                    analysisService.analyze(request);

            return ResponseEntity.ok(result);

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", ex.getMessage()));
        }
    }
}