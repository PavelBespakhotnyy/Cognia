package com.cognia.backend.dto;

import com.cognia.backend.entity.LessonMaterial;
import com.cognia.backend.util.TimeUtil;
import java.time.OffsetDateTime;
import java.util.UUID;

public record LessonMaterialResponse(
        UUID id,
        UUID lessonId,
        UUID documentId,
        String fileName,
        String fileUrl,
        String type,
        OffsetDateTime createdAt) {

    public static LessonMaterialResponse from(LessonMaterial material) {
        return new LessonMaterialResponse(
                material.getId(),
                material.getLesson().getId(),
                material.getDocument().getId(),
                material.getDocument().getFileName(),
                material.getDocument().getFileUrl(),
                material.getType(),
                TimeUtil.utc(material.getCreatedAt()));
    }
}
