
package com.decisionhelper.service;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.decisionhelper.model.AppUser;
import com.decisionhelper.model.Decision;
import com.decisionhelper.repository.DecisionRepository;

@Service
public class DecisionService {

    private final DecisionRepository decisionRepository;

    public DecisionService(DecisionRepository decisionRepository) {
        this.decisionRepository = decisionRepository;
    }

    public Decision createDecision(Decision decision, AppUser user) {
        decision.setUser(user);
        return decisionRepository.save(decision);
    }

    public Page<Decision> getAllDecisions(
            AppUser user, Pageable pageable) {
        return decisionRepository.findAllByUser(user, pageable);
    }

    public Page<Decision> getDecisionsByType(
            String type, AppUser user, Pageable pageable) {
        return decisionRepository.findByUserAndDecisionTypeIgnoreCase(
                user, type, pageable);
    }

    public Optional<Decision> getDecisionById(
            Long id, AppUser user) {
        return decisionRepository.findByIdAndUser(id, user);
    }

    public Optional<Decision> updateDecision(
            Long id, Decision updatedDecision, AppUser user) {

        return decisionRepository.findByIdAndUser(id, user)
                .map(existing -> {
                    existing.setTitle(updatedDecision.getTitle());
                    existing.setDescription(updatedDecision.getDescription());
                    existing.setDecisionType(updatedDecision.getDecisionType());
                    return decisionRepository.save(existing);
                });
    }

    public boolean deleteDecision(Long id, AppUser user) {
        Optional<Decision> decision = decisionRepository.findByIdAndUser(id, user);

        if (decision.isEmpty()) {
            return false;
        }

        decisionRepository.delete(decision.get());
        return true;
    }
}