USE student_evaluation;
-- 删除现有的admin用户
DELETE FROM users WHERE username = 'admin';
-- 插入新的admin用户，密码为 admin123
INSERT INTO users (username, password, email, real_name, role, status, created_at, updated_at) 
VALUES ('admin', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqfcMVvY1FFgdqPm6qv4f2C', 'admin@example.com', '系统管理员', 'ADMIN', 'ACTIVE', NOW(), NOW());
SELECT username, password FROM users WHERE username = 'admin';
