-- 创建数据库
CREATE DATABASE IF NOT EXISTS student_evaluation CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE student_evaluation;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    real_name VARCHAR(50),
    student_id VARCHAR(20),
    college VARCHAR(100),
    grade VARCHAR(10),
    phone VARCHAR(20),
    role ENUM('STUDENT', 'TEACHER', 'ADMIN') NOT NULL DEFAULT 'STUDENT',
    status ENUM('ACTIVE', 'INACTIVE', 'PENDING') NOT NULL DEFAULT 'ACTIVE',
    avatar_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_student_id (student_id)
);

-- 竞赛表
CREATE TABLE IF NOT EXISTS competitions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    type ENUM('PROGRAMMING', 'MATHEMATICS', 'INNOVATION', 'ACADEMIC', 'OTHER') NOT NULL,
    status ENUM('ACTIVE', 'INACTIVE', 'ENDED') NOT NULL DEFAULT 'ACTIVE',
    registration_start DATETIME,
    registration_end DATETIME,
    competition_start DATETIME,
    competition_end DATETIME,
    max_participants INT DEFAULT 0,
    current_participants INT DEFAULT 0,
    rules TEXT,
    prizes TEXT,
    created_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id),
    INDEX idx_type (type),
    INDEX idx_status (status)
);

-- 申请表
CREATE TABLE IF NOT EXISTS applications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    competition_id BIGINT,
    title VARCHAR(200) NOT NULL,
    content TEXT,
    type ENUM('SCHOLARSHIP', 'COMPETITION', 'INTERNSHIP', 'OTHER') NOT NULL,
    status ENUM('DRAFT', 'PENDING', 'APPROVED', 'REJECTED', 'WITHDRAWN') NOT NULL DEFAULT 'DRAFT',
    score INT DEFAULT 0,
    submit_time TIMESTAMP NULL,
    review_time TIMESTAMP NULL,
    reviewer_id BIGINT,
    review_comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (competition_id) REFERENCES competitions(id),
    FOREIGN KEY (reviewer_id) REFERENCES users(id),
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_type (type)
);

-- 文件记录表
CREATE TABLE IF NOT EXISTS file_records (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    application_id BIGINT,
    original_name VARCHAR(255) NOT NULL,
    stored_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size BIGINT,
    file_type VARCHAR(100),
    upload_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    uploaded_by BIGINT,
    FOREIGN KEY (application_id) REFERENCES applications(id),
    FOREIGN KEY (uploaded_by) REFERENCES users(id),
    INDEX idx_application_id (application_id)
);

-- 审核记录表
CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    application_id BIGINT NOT NULL,
    reviewer_id BIGINT NOT NULL,
    action ENUM('SUBMIT', 'REVIEW', 'APPROVE', 'REJECT', 'WITHDRAW') NOT NULL,
    comment TEXT,
    score INT,
    review_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (application_id) REFERENCES applications(id),
    FOREIGN KEY (reviewer_id) REFERENCES users(id),
    INDEX idx_application_id (application_id),
    INDEX idx_reviewer_id (reviewer_id)
);

-- 插入初始管理员用户
INSERT INTO users (username, email, password, real_name, role, status) VALUES 
('admin', 'admin@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iYqiSfFVMLkxdpMskP4z2.jbzNHi', '系统管理员', 'ADMIN', 'ACTIVE'),
('student001', 'student001@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iYqiSfFVMLkxdpMskP4z2.jbzNHi', '张三', 'STUDENT', 'ACTIVE'),
('teacher001', 'teacher001@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iYqiSfFVMLkxdpMskP4z2.jbzNHi', '李老师', 'TEACHER', 'ACTIVE');

-- 插入示例竞赛数据
INSERT INTO competitions (name, description, type, status, registration_start, registration_end, competition_start, competition_end, max_participants, rules, prizes, created_by) VALUES 
('ACM程序设计竞赛', '面向全校学生的程序设计竞赛，考察算法和编程能力', 'PROGRAMMING', 'ACTIVE', '2024-01-01 00:00:00', '2024-01-31 23:59:59', '2024-02-15 09:00:00', '2024-02-15 17:00:00', 100, '使用C++或Java编程语言，限时5小时完成题目', '一等奖3名，二等奖6名，三等奖12名', 1),
('数学建模竞赛', '全国大学生数学建模竞赛校内选拔赛', 'MATHEMATICS', 'ACTIVE', '2024-01-15 00:00:00', '2024-02-15 23:59:59', '2024-03-01 08:00:00', '2024-03-03 20:00:00', 60, '3人一组，72小时内完成建模和论文撰写', '特等奖1组，一等奖2组，二等奖4组', 1);

-- 插入示例申请数据
INSERT INTO applications (user_id, title, content, type, status, score, submit_time) VALUES 
(2, '国家奖学金申请', '我在学习和科研方面表现优秀，GPA达到3.8以上，参与了多项科研项目，发表了2篇学术论文。', 'SCHOLARSHIP', 'PENDING', 0, '2024-01-15 10:30:00'),
(2, 'ACM程序设计竞赛申请', '希望参加ACM程序设计竞赛，提升编程能力和算法思维。', 'COMPETITION', 'APPROVED', 85, '2024-01-14 14:20:00');

-- 插入审核记录
INSERT INTO reviews (application_id, reviewer_id, action, comment, review_time) VALUES 
(1, 1, 'SUBMIT', '申请已提交，等待审核', '2024-01-15 10:30:00'),
(2, 1, 'APPROVE', '申请材料齐全，同意参加竞赛', '2024-01-14 15:00:00');