package com.student.evaluation.controller;

import com.student.evaluation.entity.Competition;
import com.student.evaluation.service.CompetitionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 竞赛控制器
 */
@RestController
@RequestMapping("/competitions")
@CrossOrigin(origins = "*")
public class CompetitionController {

    @Autowired
    private CompetitionService competitionService;

    /**
     * 获取所有竞赛列表
     */
    @GetMapping
    public ResponseEntity<List<Competition>> getAllCompetitions() {
        List<Competition> competitions = competitionService.findAll();
        return ResponseEntity.ok(competitions);
    }

    /**
     * 根据ID获取竞赛详情
     */
    @GetMapping("/{id}")
    public ResponseEntity<Competition> getCompetitionById(@PathVariable Long id) {
        Competition competition = competitionService.findById(id);
        if (competition != null) {
            return ResponseEntity.ok(competition);
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * 创建新竞赛（仅管理员）
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Competition> createCompetition(@RequestBody Competition competition) {
        Competition savedCompetition = competitionService.save(competition);
        return ResponseEntity.ok(savedCompetition);
    }

    /**
     * 更新竞赛信息（仅管理员）
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Competition> updateCompetition(@PathVariable Long id, @RequestBody Competition competition) {
        competition.setId(id);
        Competition updatedCompetition = competitionService.save(competition);
        return ResponseEntity.ok(updatedCompetition);
    }

    /**
     * 删除竞赛（仅管理员）
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteCompetition(@PathVariable Long id) {
        competitionService.deleteById(id);
        return ResponseEntity.ok().build();
    }

    /**
     * 根据类型获取竞赛列表
     */
    @GetMapping("/type/{typeId}")
    public ResponseEntity<List<Competition>> getCompetitionsByType(@PathVariable Long typeId) {
        List<Competition> competitions = competitionService.findByTypeId(typeId);
        return ResponseEntity.ok(competitions);
    }

    /**
     * 根据状态获取竞赛列表
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Competition>> getCompetitionsByStatus(@PathVariable String status) {
        List<Competition> competitions = competitionService.findByStatus(status);
        return ResponseEntity.ok(competitions);
    }
}