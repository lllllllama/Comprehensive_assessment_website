package com.student.evaluation.repository;

import com.student.evaluation.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    /**
     * 根据用户ID查找申请
     */
    List<Application> findByUserId(Long userId);

    /**
     * 根据竞赛ID查找申请
     */
    List<Application> findByCompetitionId(Long competitionId);

    /**
     * 根据状态查找申请
     */
    List<Application> findByStatus(Application.Status status);

    /**
     * 根据用户ID和状态查找申请
     */
    List<Application> findByUserIdAndStatus(Long userId, Application.Status status);

    /**
     * 根据竞赛ID和状态查找申请
     */
    List<Application> findByCompetitionIdAndStatus(Long competitionId, Application.Status status);

    /**
     * 查找用户在特定竞赛中的申请
     */
    @Query("SELECT a FROM Application a WHERE a.user.id = :userId AND a.competition.id = :competitionId")
    List<Application> findByUserIdAndCompetitionId(@Param("userId") Long userId, @Param("competitionId") Long competitionId);

    /**
     * 统计用户的申请数量
     */
    long countByUserId(Long userId);

    /**
     * 统计竞赛的申请数量
     */
    long countByCompetitionId(Long competitionId);

    /**
     * 统计特定状态的申请数量
     */
    long countByStatus(Application.Status status);
}