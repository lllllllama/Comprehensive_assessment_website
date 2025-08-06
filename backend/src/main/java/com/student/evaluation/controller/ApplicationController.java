package com.student.evaluation.controller;

import com.student.evaluation.dto.ApiResponse;
import com.student.evaluation.dto.ApplicationDTO;
import com.student.evaluation.entity.Application;
import com.student.evaluation.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    /**
     * 获取当前用户的申请列表
     */
    @GetMapping("/my")
    @PreAuthorize("hasAnyRole('STUDENT', 'TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<Page<ApplicationDTO>>> getMyApplications(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String competitionType,
            Authentication authentication) {
        try {
            String username = authentication.getName();
            Pageable pageable = PageRequest.of(page, size);
            Page<ApplicationDTO> applications = applicationService.getMyApplications(username, status, competitionType, pageable);
            return ResponseEntity.ok(ApiResponse.success(applications));
        } catch (Exception e) {
            return ResponseEntity.ok(ApiResponse.error("获取申请列表失败: " + e.getMessage()));
        }
    }

    /**
     * 获取所有申请列表（管理员和教师）
     */
    @GetMapping
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<Page<ApplicationDTO>>> getAllApplications(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String competitionType) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            Page<ApplicationDTO> applications = applicationService.getAllApplications(status, competitionType, pageable);
            return ResponseEntity.ok(ApiResponse.success(applications));
        } catch (Exception e) {
            return ResponseEntity.ok(ApiResponse.error("获取申请列表失败: " + e.getMessage()));
        }
    }

    /**
     * 根据ID获取申请详情
     */
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('STUDENT', 'TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<ApplicationDTO>> getApplicationById(@PathVariable Long id, Authentication authentication) {
        try {
            String username = authentication.getName();
            ApplicationDTO application = applicationService.getApplicationById(id, username);
            return ResponseEntity.ok(ApiResponse.success(application));
        } catch (Exception e) {
            return ResponseEntity.ok(ApiResponse.error("获取申请详情失败: " + e.getMessage()));
        }
    }

    /**
     * 创建新申请
     */
    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<ApplicationDTO>> createApplication(
            @RequestBody ApplicationDTO applicationDTO,
            Authentication authentication) {
        try {
            String username = authentication.getName();
            ApplicationDTO createdApplication = applicationService.createApplication(applicationDTO, username);
            return ResponseEntity.ok(ApiResponse.success(createdApplication));
        } catch (Exception e) {
            return ResponseEntity.ok(ApiResponse.error("创建申请失败: " + e.getMessage()));
        }
    }

    /**
     * 更新申请
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<ApplicationDTO>> updateApplication(
            @PathVariable Long id,
            @RequestBody ApplicationDTO applicationDTO,
            Authentication authentication) {
        try {
            String username = authentication.getName();
            ApplicationDTO updatedApplication = applicationService.updateApplication(id, applicationDTO, username);
            return ResponseEntity.ok(ApiResponse.success(updatedApplication));
        } catch (Exception e) {
            return ResponseEntity.ok(ApiResponse.error("更新申请失败: " + e.getMessage()));
        }
    }

    /**
     * 删除申请
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
    public ResponseEntity<ApiResponse<String>> deleteApplication(@PathVariable Long id, Authentication authentication) {
        try {
            String username = authentication.getName();
            applicationService.deleteApplication(id, username);
            return ResponseEntity.ok(ApiResponse.success("删除成功"));
        } catch (Exception e) {
            return ResponseEntity.ok(ApiResponse.error("删除申请失败: " + e.getMessage()));
        }
    }

    /**
     * 审核申请
     */
    @PostMapping("/{id}/review")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<ApplicationDTO>> reviewApplication(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam(required = false) String comment,
            @RequestParam(required = false) Integer score,
            Authentication authentication) {
        try {
            String reviewerUsername = authentication.getName();
            ApplicationDTO reviewedApplication = applicationService.reviewApplication(id, status, comment, score, reviewerUsername);
            return ResponseEntity.ok(ApiResponse.success(reviewedApplication));
        } catch (Exception e) {
            return ResponseEntity.ok(ApiResponse.error("审核申请失败: " + e.getMessage()));
        }
    }

    /**
     * 批量审核申请
     */
    @PostMapping("/batch-review")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<String>> batchReviewApplications(
            @RequestParam String[] ids,
            @RequestParam String status,
            @RequestParam(required = false) String comment,
            Authentication authentication) {
        try {
            String reviewerUsername = authentication.getName();
            applicationService.batchReviewApplications(ids, status, comment, reviewerUsername);
            return ResponseEntity.ok(ApiResponse.success("批量审核成功"));
        } catch (Exception e) {
            return ResponseEntity.ok(ApiResponse.error("批量审核失败: " + e.getMessage()));
        }
    }
}