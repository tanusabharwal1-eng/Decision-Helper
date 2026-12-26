package com.decisionhelper.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

public record PossibilityRequest(

    @NotBlank(message = "Situation is required")
    @Size(min = 10, max = 2000)
    String situation,

    @Size(max = 10)
    List<@NotBlank @Size(max = 200) String> existing_options,

    @Size(max = 1000)
    String goals,

    @Size(max = 1000)
    String constraints

) {}