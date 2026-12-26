package com.decisionhelper.service;

import com.decisionhelper.dto.PossibilityRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Service
public class AIIntegrationService {

    private final RestClient restClient;

    public AIIntegrationService(
        @Value("${ml.service.url:http://localhost:8000}") String mlServiceUrl
    ) {
        this.restClient = RestClient.builder()
                .baseUrl(mlServiceUrl)
                .build();
    }

    public Map<String, Object> generatePossibilities(
            PossibilityRequest request) {

        Map<String, Object> response = restClient.post()
                .uri("/possibilities/generate")
                .body(request)
                .retrieve()
                .body(Map.class);

        if (response == null) {
            throw new IllegalStateException(
                    "AI service returned an empty response");
        }

        return response;
    }
}