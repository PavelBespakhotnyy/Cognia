package com.cognia.backend.repository;

import com.cognia.backend.entity.LessonMaterial;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LessonMaterialRepository extends JpaRepository<LessonMaterial, UUID> {

    List<LessonMaterial> findByLessonIdOrderByCreatedAtAsc(UUID lessonId);

    boolean existsByLessonIdAndDocumentId(UUID lessonId, UUID documentId);
}
