
package com.decisionhelper.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.decisionhelper.model.AppUser;
import com.decisionhelper.model.Decision;

public interface DecisionRepository extends JpaRepository<Decision, Long> {

    Page<Decision> findAllByUser(AppUser user, Pageable pageable);

    Page<Decision> findByUserAndDecisionTypeIgnoreCase(
        AppUser user,
        String decisionType,
        Pageable pageable
    );

    Optional<Decision> findByIdAndUser(Long id, AppUser user);

    List<Decision> findAllByUserOrderByCreatedAtDesc(AppUser user);
}
