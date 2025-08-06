package com.student.evaluation.repository;

import com.student.evaluation.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * 用户数据访问接口
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long>, JpaSpecificationExecutor<User> {

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    Optional<User> findByStudentId(String studentId);

    // 根据角色统计用户数量
    long countByRole(User.Role role);

    // 根据状态统计用户数量
    long countByStatus(User.Status status);

    // 根据角色和状态查询用户
    long countByRoleAndStatus(User.Role role, User.Status status);
}
