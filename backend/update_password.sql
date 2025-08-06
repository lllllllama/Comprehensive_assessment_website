USE student_evaluation;
UPDATE users SET password = '$2a$10$dXJ3SW6G7P2OnLoDVDAD/O6wS4.0cBX.1oCPBnXqpDUU6Lbz3xtHO' WHERE username = 'admin';
SELECT username, password FROM users WHERE username = 'admin';