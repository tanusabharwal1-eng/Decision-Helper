
package com.decisionhelper.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
    @NotBlank String userCode,
    @NotBlank String privateCode
) {}
