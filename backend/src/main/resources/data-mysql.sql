-- 插入测试用户数据
INSERT INTO users (username, password, email, real_name, role, status, created_at, updated_at) VALUES
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9P2.nRJ8t7EZTvW', 'admin@example.com', '系统管理员', 'ADMIN', 'ACTIVE', NOW(), NOW()),
('student001', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9P2.nRJ8t7EZTvW', 'student001@example.com', '张三', 'STUDENT', 'ACTIVE', NOW(), NOW()),
('teacher001', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9P2.nRJ8t7EZTvW', 'teacher001@example.com', '李老师', 'TEACHER', 'ACTIVE', NOW(), NOW());

-- 插入测试竞赛数据
INSERT INTO competitions (name, description, category, level, max_score, start_date, end_date, status, created_at, updated_at) VALUES
('全国大学生数学建模竞赛', '全国性数学建模竞赛，考验学生的数学建模能力', 'ACADEMIC', 'NATIONAL', 15, '2024-09-01', '2024-09-03', 'ACTIVE', NOW(), NOW()),
('ACM程序设计竞赛', '国际大学生程序设计竞赛', 'TECHNICAL', 'INTERNATIONAL', 20, '2024-10-15', '2024-10-16', 'ACTIVE', NOW(), NOW()),
('创新创业大赛', '大学生创新创业项目竞赛', 'INNOVATION', 'PROVINCIAL', 10, '2024-11-01', '2024-11-30', 'ACTIVE', NOW(), NOW());