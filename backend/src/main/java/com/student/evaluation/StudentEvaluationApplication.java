package com.student.evaluation;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * 学生综合评价系统主启动类
 */
@SpringBootApplication
@EnableJpaAuditing
public class StudentEvaluationApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentEvaluationApplication.class, args);
    }
}