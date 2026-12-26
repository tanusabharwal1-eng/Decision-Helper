package com.decisionhelper.dto;

import java.util.List;
import java.util.Map;

public record AnalysisRequest(
        List<Criterion> criteria,
        List<Alternative> alternatives
) {
    public record Criterion(String name, double weight) {}

    public record Alternative(
            String name,
            Map<String, Double> ratings
    ) {}
}