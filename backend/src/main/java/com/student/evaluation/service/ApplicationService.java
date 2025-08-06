package com.student.evaluation.service;

import com.student.evaluation.dto.ApplicationDTO;
import com.student.evaluation.entity.Application;
import com.student.evaluation.entity.User;
import com.student.evaluation.entity.Competition;
import com.student.evaluation.repository.ApplicationRepository;
import com.student.evaluation.repository.UserRepository;
import com.student.evaluation.repository.CompetitionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CompetitionRepository competitionRepository;

    /**
     * 获取当前用户的申请列表
     */
    public Page<ApplicationDTO> getMyApplications(String username, String status, String competitionType, Pageable pageable) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        List<Application> applications = applicationRepository.findByUserId(user.getId());
        
        // 过滤条件
        if (status != null && !status.isEmpty()) {
            applications = applications.stream()
                    .filter(app -> status.equals(app.getStatus().toString()))
                    .collect(Collectors.toList());
        }

        List<ApplicationDTO> dtoList = applications.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        // 简单分页处理
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), dtoList.size());
        List<ApplicationDTO> pageContent = dtoList.subList(start, end);

        return new PageImpl<>(pageContent, pageable, dtoList.size());
    }

    /**
     * 获取所有申请列表（管理员和教师）
     */
    public Page<ApplicationDTO> getAllApplications(String status, String competitionType, Pageable pageable) {
        List<Application> applications = applicationRepository.findAll();
        
        // 过滤条件
        if (status != null && !status.isEmpty()) {
            applications = applications.stream()
                    .filter(app -> status.equals(app.getStatus().toString()))
                    .collect(Collectors.toList());
        }

        List<ApplicationDTO> dtoList = applications.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        // 简单分页处理
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), dtoList.size());
        List<ApplicationDTO> pageContent = dtoList.subList(start, end);

        return new PageImpl<>(pageContent, pageable, dtoList.size());
    }

    /**
     * 根据ID获取申请详情
     */
    public ApplicationDTO getApplicationById(Long id, String username) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("申请不存在"));

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 检查权限：只有申请人、教师和管理员可以查看
        if (!application.getUser().getId().equals(user.getId()) && 
            !user.getRole().toString().equals("TEACHER") && 
            !user.getRole().toString().equals("ADMIN")) {
            throw new RuntimeException("无权限查看此申请");
        }

        return convertToDTO(application);
    }

    /**
     * 创建新申请
     */
    public ApplicationDTO createApplication(ApplicationDTO applicationDTO, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        Competition competition = competitionRepository.findById(applicationDTO.getCompetitionId())
                .orElseThrow(() -> new RuntimeException("竞赛不存在"));

        Application application = new Application();
        application.setUser(user);
        application.setCompetition(competition);
        
        // 设置奖项等级
        if (applicationDTO.getAward() != null) {
            try {
                Application.AwardLevel awardLevel = Application.AwardLevel.valueOf(applicationDTO.getAward().toUpperCase());
                application.setAwardLevel(awardLevel);
            } catch (IllegalArgumentException e) {
                // 如果无法匹配枚举，根据字符串内容设置
                if (applicationDTO.getAward().contains("一等奖")) {
                    application.setAwardLevel(Application.AwardLevel.FIRST);
                } else if (applicationDTO.getAward().contains("二等奖")) {
                    application.setAwardLevel(Application.AwardLevel.SECOND);
                } else if (applicationDTO.getAward().contains("三等奖")) {
                    application.setAwardLevel(Application.AwardLevel.THIRD);
                } else {
                    application.setAwardLevel(Application.AwardLevel.PARTICIPATION);
                }
            }
        }
        
        application.setDescription(applicationDTO.getDescription());
        application.setStatus(Application.Status.SUBMITTED);
        application.setSubmittedAt(LocalDateTime.now());

        Application savedApplication = applicationRepository.save(application);
        return convertToDTO(savedApplication);
    }

    /**
     * 更新申请
     */
    public ApplicationDTO updateApplication(Long id, ApplicationDTO applicationDTO, String username) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("申请不存在"));

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 检查权限：只有申请人可以修改
        if (!application.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("无权限修改此申请");
        }

        // 只有草稿或已提交状态的申请可以修改
        if (!application.getStatus().equals(Application.Status.DRAFT) && 
            !application.getStatus().equals(Application.Status.SUBMITTED)) {
            throw new RuntimeException("只有草稿或已提交状态的申请可以修改");
        }

        // 设置奖项等级
        if (applicationDTO.getAward() != null) {
            try {
                Application.AwardLevel awardLevel = Application.AwardLevel.valueOf(applicationDTO.getAward().toUpperCase());
                application.setAwardLevel(awardLevel);
            } catch (IllegalArgumentException e) {
                // 如果无法匹配枚举，根据字符串内容设置
                if (applicationDTO.getAward().contains("一等奖")) {
                    application.setAwardLevel(Application.AwardLevel.FIRST);
                } else if (applicationDTO.getAward().contains("二等奖")) {
                    application.setAwardLevel(Application.AwardLevel.SECOND);
                } else if (applicationDTO.getAward().contains("三等奖")) {
                    application.setAwardLevel(Application.AwardLevel.THIRD);
                } else {
                    application.setAwardLevel(Application.AwardLevel.PARTICIPATION);
                }
            }
        }
        
        application.setDescription(applicationDTO.getDescription());
        application.setUpdatedAt(LocalDateTime.now());

        Application savedApplication = applicationRepository.save(application);
        return convertToDTO(savedApplication);
    }

    /**
     * 删除申请
     */
    public void deleteApplication(Long id, String username) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("申请不存在"));

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 检查权限：只有申请人和管理员可以删除
        if (!application.getUser().getId().equals(user.getId()) && 
            !user.getRole().toString().equals("ADMIN")) {
            throw new RuntimeException("无权限删除此申请");
        }

        // 只有草稿或已提交状态的申请可以删除
        if (!application.getStatus().equals(Application.Status.DRAFT) && 
            !application.getStatus().equals(Application.Status.SUBMITTED)) {
            throw new RuntimeException("只有草稿或已提交状态的申请可以删除");
        }

        applicationRepository.delete(application);
    }

    /**
     * 审核申请
     */
    public ApplicationDTO reviewApplication(Long id, String status, String comment, Integer score, String reviewerUsername) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("申请不存在"));

        User reviewer = userRepository.findByUsername(reviewerUsername)
                .orElseThrow(() -> new RuntimeException("审核人不存在"));

        // 设置审核状态
        if ("APPROVED".equals(status)) {
            application.setStatus(Application.Status.APPROVED);
        } else if ("REJECTED".equals(status)) {
            application.setStatus(Application.Status.REJECTED);
        } else {
            throw new RuntimeException("无效的审核状态");
        }

        // 设置分数
        if (score != null) {
            application.setScore(BigDecimal.valueOf(score));
        }
        
        application.setUpdatedAt(LocalDateTime.now());

        Application savedApplication = applicationRepository.save(application);
        return convertToDTO(savedApplication);
    }

    /**
     * 批量审核申请
     */
    public void batchReviewApplications(String[] ids, String status, String comment, String reviewerUsername) {
        User reviewer = userRepository.findByUsername(reviewerUsername)
                .orElseThrow(() -> new RuntimeException("审核人不存在"));

        for (String idStr : ids) {
            try {
                Long id = Long.parseLong(idStr);
                reviewApplication(id, status, comment, null, reviewerUsername);
            } catch (Exception e) {
                // 记录错误但继续处理其他申请
                System.err.println("批量审核申请 " + idStr + " 失败: " + e.getMessage());
            }
        }
    }

    /**
     * 转换为DTO
     */
    private ApplicationDTO convertToDTO(Application application) {
        ApplicationDTO dto = new ApplicationDTO();
        dto.setId(application.getId());
        dto.setCompetitionId(application.getCompetition().getId());
        dto.setCompetitionName(application.getCompetition().getName());
        dto.setCompetitionLevel(application.getCompetition().getLevel().getDescription());
        dto.setUserId(application.getUser().getId());
        dto.setUserName(application.getUser().getRealName());
        
        // 设置奖项
        if (application.getAwardLevel() != null) {
            dto.setAward(application.getAwardLevel().getDescription());
        }
        
        dto.setDescription(application.getDescription());
        dto.setStatus(application.getStatus().toString());
        
        // 设置分数
        if (application.getScore() != null) {
            dto.setScore(application.getScore().intValue());
        }
        
        dto.setSubmitTime(application.getSubmittedAt());
        dto.setCreatedAt(application.getCreatedAt());
        dto.setUpdatedAt(application.getUpdatedAt());
        
        return dto;
    }
}