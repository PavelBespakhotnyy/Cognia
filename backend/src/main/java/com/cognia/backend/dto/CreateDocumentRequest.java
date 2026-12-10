package com.cognia.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateDocumentRequest(
        @NotBlank @Size(max = 255) String fileName,
        @NotBlank @Size(max = 500) String fileUrl) {

}
