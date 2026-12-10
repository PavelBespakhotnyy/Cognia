package com.cognia.backend.service;

import com.cognia.backend.api.ApiException;
import com.cognia.backend.dto.CreateLessonMaterialRequest;
import com.cognia.backend.dto.LessonMaterialResponse;
import com.cognia.backend.entity.Document;
import com.cognia.backend.entity.Lesson;
import com.cognia.backend.entity.LessonMaterial;
import com.cognia.backend.entity.Parent;
import com.cognia.backend.entity.Student;
import com.cognia.backend.entity.Tutor;
import com.cognia.backend.repository.DocumentRepository;
import com.cognia.backend.repository.LessonMaterialRepository;
import com.cognia.backend.repository.LessonRepository;
import com.cognia.backend.repository.ParentRepository;
import com.cognia.backend.repository.StudentRepository;
import com.cognia.backend.repository.TutorRepository;
import com.cognia.backend.security.JwtService;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LessonMaterialService {

    private static final Set<String> ALLOWED_TYPES = Set.of("MATERIAL", "HOMEWORK", "EXAM");

    private final LessonMaterialRepository lessonMaterialRepository;
    private final LessonRepository lessonRepository;
    private final DocumentRepository documentRepository;
    private final TutorRepository tutorRepository;
    private final StudentRepository studentRepository;
    private final ParentRepository parentRepository;

    public LessonMaterialService(
            LessonMaterialRepository lessonMaterialRepository,
            LessonRepository lessonRepository,
            DocumentRepository documentRepository,
            TutorRepository tutorRepository,
            StudentRepository studentRepository,
            ParentRepository parentRepository) {
        this.lessonMaterialRepository = lessonMaterialRepository;
        this.lessonRepository = lessonRepository;
        this.documentRepository = documentRepository;
        this.tutorRepository = tutorRepository;
        this.studentRepository = studentRepository;
        this.parentRepository = parentRepository;
    }

    @Transactional(readOnly = true)
    public List<LessonMaterialResponse> list(JwtService.JwtClaims claims, UUID lessonId) {
        Lesson lesson = requireLesson(lessonId);
        authorizeView(claims, lesson);
        return lessonMaterialRepository.findByLessonIdOrderByCreatedAtAsc(lessonId)
                .stream()
                .map(LessonMaterialResponse::from)
                .toList();
    }

    @Transactional
    public LessonMaterialResponse create(
            UUID userId, UUID lessonId, CreateLessonMaterialRequest request) {
        Tutor tutor = requireTutor(userId);
        Lesson lesson = requireLesson(lessonId);
        requireTutorOwnsLesson(tutor, lesson);

        if (!ALLOWED_TYPES.contains(request.type())) {
            throw badRequest("type must be one of MATERIAL, HOMEWORK, EXAM.");
        }

        Document document = documentRepository.findById(request.documentId())
                .orElseThrow(() -> notFound("Document was not found."));
        if (!tutor.getId().equals(document.getOwner().getId())) {
            throw forbidden("This document belongs to another tutor.");
        }

        if (lessonMaterialRepository.existsByLessonIdAndDocumentId(lessonId, document.getId())) {
            throw conflict("This document is already attached to the lesson.");
        }

        LessonMaterial material = new LessonMaterial();
        material.setId(UUID.randomUUID());
        material.setLesson(lesson);
        material.setDocument(document);
        material.setType(request.type());
        material.setCreatedAt(OffsetDateTime.now());
        lessonMaterialRepository.saveAndFlush(material);

        return LessonMaterialResponse.from(material);
    }

    @Transactional
    public LessonMaterialResponse delete(UUID userId, UUID lessonId, UUID materialId) {
        Tutor tutor = requireTutor(userId);
        Lesson lesson = requireLesson(lessonId);
        requireTutorOwnsLesson(tutor, lesson);

        LessonMaterial material = lessonMaterialRepository.findById(materialId)
                .orElseThrow(() -> notFound("Lesson material was not found."));
        if (!lessonId.equals(material.getLesson().getId())) {
            throw notFound("Lesson material was not found.");
        }

        LessonMaterialResponse response = LessonMaterialResponse.from(material);
        lessonMaterialRepository.delete(material);

        return response;
    }

    private void authorizeView(JwtService.JwtClaims claims, Lesson lesson) {
        switch (claims.role()) {
            case "TUTOR" -> {
                Tutor tutor = requireTutor(claims.userId());
                requireTutorOwnsLesson(tutor, lesson);
            }
            case "STUDENT" -> {
                Student student = studentRepository.findByUserId(claims.userId())
                        .orElseThrow(() -> notFound("Student profile was not found."));
                if (lesson.getStudent() == null || !student.getId().equals(lesson.getStudent().getId())) {
                    throw forbidden("This lesson belongs to another student.");
                }
            }
            case "PARENT" -> {
                Parent parent = parentRepository.findByUserId(claims.userId())
                        .orElseThrow(() -> notFound("Parent profile was not found."));
                Student student = lesson.getStudent();
                if (student == null || student.getParent() == null
                        || !parent.getId().equals(student.getParent().getId())) {
                    throw forbidden("This lesson belongs to another parent.");
                }
            }
            default -> throw forbidden("This role cannot read lessons.");
        }
    }

    private void requireTutorOwnsLesson(Tutor tutor, Lesson lesson) {
        if (!tutor.getId().equals(lesson.getTutor().getId())) {
            throw forbidden("This lesson belongs to another tutor.");
        }
    }

    private Lesson requireLesson(UUID lessonId) {
        return lessonRepository.findById(lessonId)
                .orElseThrow(() -> notFound("Lesson was not found."));
    }

    private Tutor requireTutor(UUID userId) {
        return tutorRepository.findByUserId(userId)
                .orElseThrow(() -> notFound("Tutor profile was not found."));
    }

    private ApiException notFound(String message) {
        return new ApiException(HttpStatus.NOT_FOUND, "NOT_FOUND", message);
    }

    private ApiException forbidden(String message) {
        return new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN", message);
    }

    private ApiException badRequest(String message) {
        return new ApiException(HttpStatus.BAD_REQUEST, "VALIDATION_ERROR", message);
    }

    private ApiException conflict(String message) {
        return new ApiException(HttpStatus.CONFLICT, "CONFLICT", message);
    }
}
