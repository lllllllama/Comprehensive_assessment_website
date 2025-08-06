USE student_evaluation;
UPDATE users SET password = '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqfcMVvY1FFgdqPm6qv4f2C' WHERE username = 'admin';
SELECT username, password FROM users WHERE username = 'admin';