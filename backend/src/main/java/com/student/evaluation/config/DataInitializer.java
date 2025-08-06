package com.student.evaluation.config;

import com.student.evaluation.entity.*;
import com.student.evaluation.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // 检查是否已有数据
        if (userRepository.count() > 0) {
            return;
        }

        // 创建管理员用户
        User admin = new User();
        admin.setUsername("admin");
        admin.setEmail("admin@example.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setRealName("系统管理员");
        admin.setRole(User.Role.ADMIN);
        admin.setStatus(User.Status.ACTIVE);
        userRepository.save(admin);

        // 创建学生用户
        User student = new User();
        student.setUsername("student001");
        student.setEmail("student001@example.com");
        student.setPassword(passwordEncoder.encode("student123"));
        student.setRealName("张三");
        student.setStudentId("2021001");
        student.setRole(User.Role.STUDENT);
        student.setStatus(User.Status.ACTIVE);
        userRepository.save(student);

        // 创建教师用户
        User teacher = new User();
        teacher.setUsername("teacher001");
        teacher.setEmail("teacher001@example.com");
        teacher.setPassword(passwordEncoder.encode("teacher123"));
        teacher.setRealName("李老师");
        teacher.setRole(User.Role.TEACHER);
        teacher.setStatus(User.Status.ACTIVE);
        userRepository.save(teacher);

        System.out.println("=== 测试账号信息 ===");
        System.out.println("管理员: admin / admin123");
        System.out.println("学生: student001 / student123");
        System.out.println("教师: teacher001 / teacher123");
        System.out.println("==================");
    }
}