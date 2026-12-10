package com.cognia.backend.controller;

import com.cognia.backend.api.ApiListResponse;
import com.cognia.backend.api.ApiResponse;
import com.cognia.backend.api.Pagination;
import com.cognia.backend.dto.CreateDocumentRequest;
import com.cognia.backend.dto.DocumentResponse;
import com.cognia.backend.security.JwtService;
import com.cognia.backend.security.RequestAuth;
import com.cognia.backend.service.DocumentService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final DocumentService documentService;
    private final RequestAuth requestAuth;

    public DocumentController(DocumentService documentService, RequestAuth requestAuth) {
        this.documentService = documentService;
        this.requestAuth = requestAuth;
    }

    @GetMapping
    public ApiListResponse<DocumentResponse> list(
            @RequestHeader(value = "Authorization", required = false) String authorizationHeader,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int pageSize) {
        JwtService.JwtClaims claims = requestAuth.requireRole(authorizationHeader, "TUTOR");
        return Pagination.of(documentService.list(claims.userId()), page, pageSize);
    }

    @PostMapping
    public ApiResponse<DocumentResponse> create(
            @RequestHeader(value = "Authorization", required = false) String authorizationHeader,
            @Valid @RequestBody CreateDocumentRequest request) {
        JwtService.JwtClaims claims = requestAuth.requireRole(authorizationHeader, "TUTOR");
        return ApiResponse.ok(documentService.create(claims.userId(), request));
    }
}
