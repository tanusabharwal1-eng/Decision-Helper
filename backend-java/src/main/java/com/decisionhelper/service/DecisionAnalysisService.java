package com.decisionhelper.service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.stereotype.Service;

import com.decisionhelper.dto.AnalysisRequest;

@Service
public class DecisionAnalysisService {

    public Map<String, Object> analyze(AnalysisRequest request) {

        if (request == null || request.criteria() == null
                || request.alternatives() == null) {
            throw new IllegalArgumentException(
                    "Criteria and alternatives are required");
        }

        if (request.criteria().isEmpty()
                || request.alternatives().isEmpty()) {
            throw new IllegalArgumentException(
                    "Add at least one criterion and one alternative");
        }

        Set<String> criterionNames = new HashSet<>();
        double totalWeight = 0;

        for (var criterion : request.criteria()) {
            if (criterion == null || criterion.name() == null
                    || criterion.name().isBlank()
                    || !Double.isFinite(criterion.weight())
                    || criterion.weight() <= 0) {
                throw new IllegalArgumentException(
                        "Each criterion needs a name and positive weight");
            }

            if (!criterionNames.add(criterion.name())) {
                throw new IllegalArgumentException(
                        "Duplicate criterion: " + criterion.name());
            }

            totalWeight += criterion.weight();
        }

        List<Map<String, Object>> results = new ArrayList<>();
        Set<String> alternativeNames = new HashSet<>();

        for (var alternative : request.alternatives()) {

            if (alternative == null || alternative.name() == null
                    || alternative.name().isBlank()
                    || alternative.ratings() == null) {
                throw new IllegalArgumentException(
                        "Each alternative needs a name and ratings");
            }

            if (!alternativeNames.add(alternative.name())) {
                throw new IllegalArgumentException(
                        "Duplicate alternative: " + alternative.name());
            }

            double score = 0;
            Map<String, Double> normalizedWeights = new LinkedHashMap<>();

            for (var criterion : request.criteria()) {
                Double rating = alternative.ratings()
                        .get(criterion.name());

                if (rating == null || !Double.isFinite(rating)
                        || rating < 0 || rating > 10) {
                    throw new IllegalArgumentException(
                            "Rating for " + criterion.name()
                                    + " must be between 0 and 10");
                }

                double normalizedWeight =
                        criterion.weight() / totalWeight;

                normalizedWeights.put(
                        criterion.name(),
                        normalizedWeight
                );

                score += normalizedWeight * rating;
            }

            Map<String, Object> result = new LinkedHashMap<>();
            result.put("name", alternative.name());
            result.put("score", Math.round(score * 100.0) / 100.0);
            result.put("ratings", alternative.ratings());

            results.add(result);
        }

        results.sort((a, b) ->
                Double.compare(
                        (Double) b.get("score"),
                        (Double) a.get("score")
                )
        );

        for (int i = 0; i < results.size(); i++) {
            results.get(i).put("rank", i + 1);
        }

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("method", "Weighted Multi-Criteria Decision Analysis");
        response.put("modelType", "Rule-based weighted scoring");
        response.put("results", results);
        response.put("recommendedAlternative", results.get(0).get("name"));

        return response;
    }
}