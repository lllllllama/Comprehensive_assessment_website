package com.student.evaluation.repository;

import com.student.evaluation.entity.Competition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 竞赛数据访问接口
 */
@Repository
public interface CompetitionRepository extends JpaRepository<Competition, Long> {

    /**
     * 根据竞赛类型ID查找竞赛
     */
    List<Competition> findByTypeId(Long typeId);

    /**
     * 根据状态查找竞赛
     */
    List<Competition> findByStatus(String status);

    /**
     * 根据名称查找竞赛
     */
    Competition findByName(String name);

    /**
     * 根据级别查找竞赛
     */
    List<Competition> findByLevel(String level);

    /**
     * 查找活跃的竞赛
     */
    @Query("SELECT c FROM Competition c WHERE c.status = 'ACTIVE'")
    List<Competition> findActiveCompetitions();

    /**
     * 根据名称模糊查询竞赛
     */
    @Query("SELECT c FROM Competition c WHERE c.name LIKE %:name%")
    List<Competition> findByNameContaining(@Param("name") String name);

    /**
     * 根据竞赛类型和状态查找竞赛
     */
    @Query("SELECT c FROM Competition c WHERE c.type.id = :typeId AND c.status = :status")
    List<Competition> findByTypeIdAndStatus(@Param("typeId") Long typeId, @Param("status") String status);
}