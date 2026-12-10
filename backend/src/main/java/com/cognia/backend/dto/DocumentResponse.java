package com.cognia.backend.dto;

import com.cognia.backend.entity.Document;
import com.cognia.backend.util.TimeUtil;
import java.time.OffsetDateTime;
import java.util.UUID;

public record DocumentResponse(
        UUID id,
        UUID ownerId,
        String fileName,
        String fileUrl,
        OffsetDateTime createdAt) {

    public static DocumentResponse from(Document document) {
        return new DocumentResponse(
                document.getId(),
                document.getOwner().getId(),
                document.getFileName(),
                document.getFileUrl(),
                TimeUtil.utc(document.getCreatedAt()));
    }
}
