package com.student.evaluation.config;

import com.student.evaluation.entity.User;
import com.student.evaluation.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * 密码初始化器
 */
@Component
public class PasswordInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // 检查是否需要创建admin用户
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setEmail("admin@example.com");
            admin.setRealName("系统管理员");
            admin.setRole(User.Role.ADMIN);
            admin.setStatus(User.Status.ACTIVE);
            userRepository.save(admin);
            System.out.println("✅ Admin用户创建成功，用户名: admin, 密码: admin123");
        }

        // 更新现有用户的密码
        User student = userRepository.findByUsername("student001").orElse(null);
        if (student != null) {
            student.setPassword(passwordEncoder.encode("student123"));
            userRepository.save(student);
            System.out.println("✅ Student001密码更新成功，用户名: student001, 密码: student123");
        }

        User teacher = userRepository.findByUsername("teacher001").orElse(null);
        if (teacher != null) {
            teacher.setPassword(passwordEncoder.encode("teacher123"));
            userRepository.save(teacher);
            System.out.println("✅ Teacher001密码更新成功，用户名: teacher001, 密码: teacher123");
        }
    }
}