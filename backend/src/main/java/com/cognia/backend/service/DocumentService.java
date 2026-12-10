package com.cognia.backend.service;

import com.cognia.backend.api.ApiException;
import com.cognia.backend.dto.CreateDocumentRequest;
import com.cognia.backend.dto.DocumentResponse;
import com.cognia.backend.entity.Document;
import com.cognia.backend.entity.Tutor;
import com.cognia.backend.repository.DocumentRepository;
import com.cognia.backend.repository.TutorRepository;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final TutorRepository tutorRepository;

    public DocumentService(
            DocumentRepository documentRepository,
            TutorRepository tutorRepository) {
        this.documentRepository = documentRepository;
        this.tutorRepository = tutorRepository;
    }

    @Transactional(readOnly = true)
    public List<DocumentResponse> list(UUID userId) {
        Tutor tutor = requireTutor(userId);
        return documentRepository.findByOwnerIdOrderByCreatedAtDesc(tutor.getId())
                .stream()
                .map(DocumentResponse::from)
                .toList();
    }

    @Transactional
    public DocumentResponse create(UUID userId, CreateDocumentRequest request) {
        Tutor tutor = requireTutor(userId);

        Document document = new Document();
        document.setId(UUID.randomUUID());
        document.setOwner(tutor);
        document.setFileName(request.fileName());
        document.setFileUrl(request.fileUrl());
        document.setCreatedAt(OffsetDateTime.now());
        documentRepository.saveAndFlush(document);

        return DocumentResponse.from(document);
    }

    private Tutor requireTutor(UUID userId) {
        return tutorRepository.findByUserId(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "NOT_FOUND", "Tutor profile was not found."));
    }
}
