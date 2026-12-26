
package com.decisionhelper.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "app_users")
public class AppUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 60)
    private String name;

    @Column(nullable = false, unique = true, length = 100)
    private String userCode;

    @Column(nullable = false, length = 255)
    private String codeHash;

    @Column(length = 64)
    private String sessionHash;

    private LocalDateTime sessionExpiry;

    private LocalDateTime createdAt;

    public AppUser() {}

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getUserCode() { return userCode; }
    public void setUserCode(String userCode) { this.userCode = userCode; }
    public String getCodeHash() { return codeHash; }
    public void setCodeHash(String codeHash) { this.codeHash = codeHash; }
    public String getSessionHash() { return sessionHash; }
    public void setSessionHash(String sessionHash) { this.sessionHash = sessionHash; }
    public LocalDateTime getSessionExpiry() { return sessionExpiry; }
    public void setSessionExpiry(LocalDateTime sessionExpiry) { this.sessionExpiry = sessionExpiry; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
