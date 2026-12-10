package com.cognia.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.UUID;

public record CreateLessonMaterialRequest(
        @NotNull UUID documentId,
        @NotBlank @Size(max = 10) String type) {

}
