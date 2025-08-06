-- 学生综合评价加分系统完整数据库初始化脚本

-- 创建数据库（如果使用MySQL）
-- CREATE DATABASE IF NOT EXISTS student_evaluation CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE student_evaluation;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(255) NOT NULL COMMENT '密码',
    email VARCHAR(100) NOT NULL UNIQUE COMMENT '邮箱',
    real_name VARCHAR(50) NOT NULL COMMENT '真实姓名',
    student_id VARCHAR(20) UNIQUE COMMENT '学号',
    phone VARCHAR(20) COMMENT '电话',
    role ENUM('STUDENT', 'TEACHER', 'ADMIN') NOT NULL DEFAULT 'STUDENT' COMMENT '角色',
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE' COMMENT '状态',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) COMMENT '用户表';

-- 竞赛类型表
CREATE TABLE IF NOT EXISTS competition_types (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE COMMENT '类型名称',
    description TEXT COMMENT '类型描述',
    base_score INT NOT NULL DEFAULT 0 COMMENT '基础分数',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) COMMENT '竞赛类型表';

-- 竞赛表
CREATE TABLE IF NOT EXISTS competitions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL COMMENT '竞赛名称',
    description TEXT COMMENT '竞赛描述',
    type_id BIGINT NOT NULL COMMENT '竞赛类型ID',
    organizer VARCHAR(200) COMMENT '主办方',
    level ENUM('NATIONAL', 'PROVINCIAL', 'MUNICIPAL', 'SCHOOL') NOT NULL COMMENT '竞赛级别',
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE' COMMENT '状态',
    start_date DATE COMMENT '开始日期',
    end_date DATE COMMENT '结束日期',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (type_id) REFERENCES competition_types(id) ON DELETE RESTRICT
) COMMENT '竞赛表';

-- 申请表
CREATE TABLE IF NOT EXISTS applications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL COMMENT '申请标题',
    description TEXT COMMENT '申请描述',
    competition_id BIGINT NOT NULL COMMENT '竞赛ID',
    applicant_id BIGINT NOT NULL COMMENT '申请人ID',
    status ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING' COMMENT '申请状态',
    score INT DEFAULT 0 COMMENT '得分',
    award_level VARCHAR(50) COMMENT '获奖等级',
    certificate_number VARCHAR(100) COMMENT '证书编号',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (competition_id) REFERENCES competitions(id) ON DELETE RESTRICT,
    FOREIGN KEY (applicant_id) REFERENCES users(id) ON DELETE CASCADE
) COMMENT '申请表';

-- 审核记录表
CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    application_id BIGINT NOT NULL COMMENT '申请ID',
    reviewer_id BIGINT NOT NULL COMMENT '审核员ID',
    status ENUM('APPROVED', 'REJECTED') NOT NULL COMMENT '审核状态',
    comment TEXT COMMENT '审核意见',
    score INT COMMENT '评分',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
    FOREIGN KEY (reviewer_id) REFERENCES users(id) ON DELETE RESTRICT
) COMMENT '审核记录表';

-- 文件记录表
CREATE TABLE IF NOT EXISTS file_records (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    original_name VARCHAR(255) NOT NULL COMMENT '原始文件名',
    stored_name VARCHAR(255) NOT NULL COMMENT '存储文件名',
    file_path VARCHAR(500) NOT NULL COMMENT '文件路径',
    file_size BIGINT NOT NULL COMMENT '文件大小',
    content_type VARCHAR(100) COMMENT '文件类型',
    application_id BIGINT COMMENT '关联申请ID',
    uploader_id BIGINT NOT NULL COMMENT '上传者ID',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
    FOREIGN KEY (uploader_id) REFERENCES users(id) ON DELETE CASCADE
) COMMENT '文件记录表';

-- 创建索引
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_student_id ON users(student_id);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);

CREATE INDEX idx_competitions_type_id ON competitions(type_id);
CREATE INDEX idx_competitions_status ON competitions(status);
CREATE INDEX idx_competitions_level ON competitions(level);

CREATE INDEX idx_applications_competition_id ON applications(competition_id);
CREATE INDEX idx_applications_applicant_id ON applications(applicant_id);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_created_at ON applications(created_at);

CREATE INDEX idx_reviews_application_id ON reviews(application_id);
CREATE INDEX idx_reviews_reviewer_id ON reviews(reviewer_id);
CREATE INDEX idx_reviews_created_at ON reviews(created_at);

CREATE INDEX idx_file_records_application_id ON file_records(application_id);
CREATE INDEX idx_file_records_uploader_id ON file_records(uploader_id);

-- 插入初始数据

-- 插入竞赛类型
INSERT INTO competition_types (name, description, base_score) VALUES
('学科竞赛', '各类学科知识竞赛', 10),
('科技创新', '科技创新类竞赛', 15),
('文体活动', '文化体育类活动', 5),
('社会实践', '社会实践类活动', 8),
('创业创新', '创业创新类竞赛', 12);

-- 插入管理员用户
INSERT INTO users (username, password, email, real_name, role, status) VALUES
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBaLzfKW.j.Amu', 'admin@example.com', '系统管理员', 'ADMIN', 'ACTIVE');

-- 插入教师用户
INSERT INTO users (username, password, email, real_name, role, status) VALUES
('teacher001', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBaLzfKW.j.Amu', 'teacher001@example.com', '张老师', 'TEACHER', 'ACTIVE'),
('teacher002', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBaLzfKW.j.Amu', 'teacher002@example.com', '李老师', 'TEACHER', 'ACTIVE');

-- 插入学生用户
INSERT INTO users (username, password, email, real_name, student_id, role, status) VALUES
('student001', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBaLzfKW.j.Amu', 'student001@example.com', '张三', '2021001', 'STUDENT', 'ACTIVE'),
('student002', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBaLzfKW.j.Amu', 'student002@example.com', '李四', '2021002', 'STUDENT', 'ACTIVE'),
('student003', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBaLzfKW.j.Amu', 'student003@example.com', '王五', '2021003', 'STUDENT', 'ACTIVE');

-- 插入竞赛信息
INSERT INTO competitions (name, description, type_id, organizer, level, status, start_date, end_date) VALUES
('全国大学生数学建模竞赛', '全国性数学建模竞赛，考验学生的数学建模能力', 1, '中国工业与应用数学学会', 'NATIONAL', 'ACTIVE', '2024-09-01', '2024-09-30'),
('全国大学生程序设计竞赛', '程序设计能力竞赛', 2, '中国计算机学会', 'NATIONAL', 'ACTIVE', '2024-10-01', '2024-10-31'),
('省级创新创业大赛', '创新创业项目竞赛', 5, '省教育厅', 'PROVINCIAL', 'ACTIVE', '2024-11-01', '2024-11-30'),
('校园文化艺术节', '校园文化艺术类活动', 3, '学校团委', 'SCHOOL', 'ACTIVE', '2024-12-01', '2024-12-31');

-- 插入示例申请
INSERT INTO applications (title, description, competition_id, applicant_id, status, score, award_level) VALUES
('数学建模竞赛申请', '参加全国大学生数学建模竞赛，获得省级二等奖', 1, 4, 'APPROVED', 15, '省级二等奖'),
('程序设计竞赛申请', '参加程序设计竞赛，目前正在审核中', 2, 5, 'PENDING', 0, NULL),
('创新创业项目申请', '智能校园管理系统项目', 3, 6, 'APPROVED', 20, '省级一等奖');

-- 插入审核记录
INSERT INTO reviews (application_id, reviewer_id, status, comment, score) VALUES
(1, 2, 'APPROVED', '项目质量较高，符合加分要求', 15),
(3, 3, 'APPROVED', '创新性强，实用价值高', 20);

-- 默认密码说明
-- 所有用户的默认密码都是对应的用户名 + "123"
-- 例如：admin的密码是admin123，student001的密码是student123