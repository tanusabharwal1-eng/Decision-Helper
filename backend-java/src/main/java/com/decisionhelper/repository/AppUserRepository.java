
package com.decisionhelper.repository;

import com.decisionhelper.model.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByUserCode(String userCode);
    Optional<AppUser> findBySessionHash(String sessionHash);
    boolean existsByUserCode(String userCode);
}
