package com.student.evaluation.service;

import com.student.evaluation.entity.Competition;
import com.student.evaluation.repository.CompetitionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * 竞赛服务类
 */
@Service
public class CompetitionService {

    @Autowired
    private CompetitionRepository competitionRepository;

    /**
     * 获取所有竞赛
     */
    public List<Competition> findAll() {
        return competitionRepository.findAll();
    }

    /**
     * 根据ID查找竞赛
     */
    public Competition findById(Long id) {
        Optional<Competition> competition = competitionRepository.findById(id);
        return competition.orElse(null);
    }

    /**
     * 保存竞赛
     */
    public Competition save(Competition competition) {
        return competitionRepository.save(competition);
    }

    /**
     * 根据ID删除竞赛
     */
    public void deleteById(Long id) {
        competitionRepository.deleteById(id);
    }

    /**
     * 根据类型ID查找竞赛
     */
    public List<Competition> findByTypeId(Long typeId) {
        return competitionRepository.findByTypeId(typeId);
    }

    /**
     * 根据状态查找竞赛
     */
    public List<Competition> findByStatus(String status) {
        return competitionRepository.findByStatus(status);
    }

    /**
     * 检查竞赛是否存在
     */
    public boolean existsById(Long id) {
        return competitionRepository.existsById(id);
    }

    /**
     * 根据名称查找竞赛
     */
    public Competition findByName(String name) {
        return competitionRepository.findByName(name);
    }

    /**
     * 获取活跃的竞赛列表
     */
    public List<Competition> findActiveCompetitions() {
        return competitionRepository.findByStatus("ACTIVE");
    }
}