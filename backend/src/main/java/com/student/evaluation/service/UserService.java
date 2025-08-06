package com.student.evaluation.service;

import com.student.evaluation.entity.User;
import com.student.evaluation.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.Predicate;
import java.time.LocalDateTime;
import java.util.*;

/**
 * 用户服务类
 */
@Service
public class UserService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = findByUsername(username);
        if (user == null) {
            throw new UsernameNotFoundException("用户不存在: " + username);
        }
        
        return org.springframework.security.core.userdetails.User.builder()
                .username(user.getUsername())
                .password(user.getPassword())
                .authorities(Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + user.getRole().name())))
                .accountExpired(false)
                .accountLocked(user.getStatus() != User.Status.ACTIVE)
                .credentialsExpired(false)
                .disabled(user.getStatus() == User.Status.INACTIVE)
                .build();
    }

    public User findByUsername(String username) {
        Optional<User> user = userRepository.findByUsername(username);
        return user.orElse(userRepository.findByEmail(username).orElse(null));
    }

    public User findById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    public User save(User user) {
        return userRepository.save(user);
    }

    public boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }

    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    @Autowired
    private PasswordEncoder passwordEncoder;

    // 获取所有用户（管理员功能）
    public Page<User> getAllUsers(String role, String status, String keyword, Pageable pageable) {
        Specification<User> spec = (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (role != null && !role.isEmpty()) {
                predicates.add(criteriaBuilder.equal(root.get("role"), User.Role.valueOf(role)));
            }

            if (status != null && !status.isEmpty()) {
                predicates.add(criteriaBuilder.equal(root.get("status"), User.Status.valueOf(status)));
            }

            if (keyword != null && !keyword.isEmpty()) {
                Predicate usernamePredicate = criteriaBuilder.like(root.get("username"), "%" + keyword + "%");
                Predicate realNamePredicate = criteriaBuilder.like(root.get("realName"), "%" + keyword + "%");
                Predicate emailPredicate = criteriaBuilder.like(root.get("email"), "%" + keyword + "%");
                predicates.add(criteriaBuilder.or(usernamePredicate, realNamePredicate, emailPredicate));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };

        return userRepository.findAll(spec, pageable);
    }

    // 根据ID获取用户
    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    // 更新用户状态
    @Transactional
    public User updateUserStatus(Long id, String status) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        user.setStatus(User.Status.valueOf(status));
        user.setUpdatedAt(LocalDateTime.now());
        return userRepository.save(user);
    }

    // 更新用户角色
    @Transactional
    public User updateUserRole(Long id, String role) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        user.setRole(User.Role.valueOf(role));
        user.setUpdatedAt(LocalDateTime.now());
        return userRepository.save(user);
    }

    // 重置用户密码
    @Transactional
    public String resetUserPassword(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 生成新密码（这里简单使用用户名+123作为新密码）
        String newPassword = user.getUsername() + "123";
        user.setPassword(passwordEncoder.encode(newPassword));
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);

        return newPassword;
    }

    // 删除用户
    @Transactional
    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 检查是否可以删除（例如，不能删除有申请记录的用户）
        // 这里可以添加更多的业务逻辑检查

        userRepository.delete(user);
    }

    // 获取用户统计信息
    public Map<String, Object> getUserStats() {
        Map<String, Object> stats = new HashMap<>();

        // 总用户数
        long totalUsers = userRepository.count();
        stats.put("totalUsers", totalUsers);

        // 各角色用户数
        long adminCount = userRepository.countByRole(User.Role.ADMIN);
        long teacherCount = userRepository.countByRole(User.Role.TEACHER);
        long studentCount = userRepository.countByRole(User.Role.STUDENT);

        stats.put("adminCount", adminCount);
        stats.put("teacherCount", teacherCount);
        stats.put("studentCount", studentCount);

        // 各状态用户数
        long activeCount = userRepository.countByStatus(User.Status.ACTIVE);
        long inactiveCount = userRepository.countByStatus(User.Status.INACTIVE);

        stats.put("activeCount", activeCount);
        stats.put("inactiveCount", inactiveCount);

        return stats;
    }

    // 获取所有用户（简单版本）
    public List<User> findAll() {
        return userRepository.findAll();
    }

    // 更新用户资料
    @Transactional
    public User updateProfile(String username, User userUpdate) {
        User user = findByUsername(username);
        if (user == null) {
            throw new RuntimeException("用户不存在");
        }

        // 更新允许修改的字段
        if (userUpdate.getRealName() != null) {
            user.setRealName(userUpdate.getRealName());
        }
        if (userUpdate.getEmail() != null) {
            user.setEmail(userUpdate.getEmail());
        }
        if (userUpdate.getPhone() != null) {
            user.setPhone(userUpdate.getPhone());
        }
        if (userUpdate.getStudentId() != null) {
            user.setStudentId(userUpdate.getStudentId());
        }

        user.setUpdatedAt(LocalDateTime.now());
        return userRepository.save(user);
    }

    // 更新用户状态（简单版本）
    @Transactional
    public User updateStatus(Long id, User.Status status) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        user.setStatus(status);
        user.setUpdatedAt(LocalDateTime.now());
        return userRepository.save(user);
    }

    // 删除用户（简单版本）
    @Transactional
    public void deleteById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        userRepository.delete(user);
    }
}
