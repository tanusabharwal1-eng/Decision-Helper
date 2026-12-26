
package com.decisionhelper.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
    @NotBlank @Size(min = 2, max = 60) String name,
    @NotBlank @Size(min = 3, max = 100) String userCode,
    @NotBlank @Size(min = 10, max = 100) String privateCode
) {}
