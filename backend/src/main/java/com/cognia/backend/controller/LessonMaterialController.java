package com.cognia.backend.controller;

import com.cognia.backend.api.ApiListResponse;
import com.cognia.backend.api.ApiResponse;
import com.cognia.backend.api.Pagination;
import com.cognia.backend.dto.CreateLessonMaterialRequest;
import com.cognia.backend.dto.LessonMaterialResponse;
import com.cognia.backend.security.JwtService;
import com.cognia.backend.security.RequestAuth;
import com.cognia.backend.service.LessonMaterialService;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/lessons/{lessonId}/materials")
public class LessonMaterialController {

    private final LessonMaterialService lessonMaterialService;
    private final RequestAuth requestAuth;

    public LessonMaterialController(
            LessonMaterialService lessonMaterialService,
            RequestAuth requestAuth) {
        this.lessonMaterialService = lessonMaterialService;
        this.requestAuth = requestAuth;
    }

    @GetMapping
    public ApiListResponse<LessonMaterialResponse> list(
            @RequestHeader(value = "Authorization", required = false) String authorizationHeader,
            @PathVariable UUID lessonId,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int pageSize) {
        JwtService.JwtClaims claims = requestAuth.requireAnyRole(
                authorizationHeader, "TUTOR", "STUDENT", "PARENT");
        return Pagination.of(lessonMaterialService.list(claims, lessonId), page, pageSize);
    }

    @PostMapping
    public ApiResponse<LessonMaterialResponse> create(
            @RequestHeader(value = "Authorization", required = false) String authorizationHeader,
            @PathVariable UUID lessonId,
            @Valid @RequestBody CreateLessonMaterialRequest request) {
        JwtService.JwtClaims claims = requestAuth.requireRole(authorizationHeader, "TUTOR");
        return ApiResponse.ok(lessonMaterialService.create(claims.userId(), lessonId, request));
    }

    @DeleteMapping("/{materialId}")
    public ApiResponse<LessonMaterialResponse> delete(
            @RequestHeader(value = "Authorization", required = false) String authorizationHeader,
            @PathVariable UUID lessonId,
            @PathVariable UUID materialId) {
        JwtService.JwtClaims claims = requestAuth.requireRole(authorizationHeader, "TUTOR");
        return ApiResponse.ok(lessonMaterialService.delete(claims.userId(), lessonId, materialId));
    }
}
