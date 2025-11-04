-- Sample data for testing
-- Insert sample users (password: 'password123' - hashed with bcrypt)

-- HR User
INSERT INTO users (email, password_hash, full_name, role, department, position, employee_id, phone)
VALUES 
  ('hr@company.com', '$2a$10$rKvVLZ8L8qN8qN8qN8qN8eN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN', 'สมชาย ใจดี', 'hr', 'Human Resources', 'HR Manager', 'HR001', '081-234-5678'),
  ('hr2@company.com', '$2a$10$rKvVLZ8L8qN8qN8qN8qN8eN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN', 'สมหญิง รักงาน', 'hr', 'Human Resources', 'HR Officer', 'HR002', '081-234-5679');

-- Evaluatee Users
INSERT INTO users (email, password_hash, full_name, role, department, position, employee_id, phone)
VALUES 
  ('john@company.com', '$2a$10$rKvVLZ8L8qN8qN8qN8qN8eN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN', 'จอห์น สมิธ', 'evaluatee', 'Engineering', 'Software Engineer', 'ENG001', '082-345-6789'),
  ('jane@company.com', '$2a$10$rKvVLZ8L8qN8qN8qN8qN8eN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN', 'เจน โจนส์', 'evaluatee', 'Marketing', 'Marketing Manager', 'MKT001', '082-345-6790'),
  ('bob@company.com', '$2a$10$rKvVLZ8L8qN8qN8qN8qN8eN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN', 'บ๊อบ บราวน์', 'evaluatee', 'Sales', 'Sales Executive', 'SAL001', '082-345-6791');

-- Evaluator Users
INSERT INTO users (email, password_hash, full_name, role, department, position, employee_id, phone)
VALUES 
  ('eval1@company.com', '$2a$10$rKvVLZ8L8qN8qN8qN8qN8eN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN', 'ดร.สมศักดิ์ วิชาการ', 'evaluator', 'Management', 'Senior Manager', 'MGT001', '083-456-7890'),
  ('eval2@company.com', '$2a$10$rKvVLZ8L8qN8qN8qN8qN8eN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN', 'ผศ.สมหมาย ประเมิน', 'evaluator', 'Management', 'Director', 'MGT002', '083-456-7891'),
  ('eval3@company.com', '$2a$10$rKvVLZ8L8qN8qN8qN8qN8eN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN', 'คุณสมพร ชำนาญ', 'evaluator', 'Management', 'Department Head', 'MGT003', '083-456-7892');

-- Sample evaluation round
INSERT INTO evaluation_rounds (title, description, start_date, end_date, evaluation_deadline, status, created_by)
VALUES 
  (
    'การประเมินผลการปฏิบัติงาน ประจำปี 2568',
    'การประเมินผลการปฏิบัติงานประจำปีของพนักงานทุกระดับ เพื่อพิจารณาความดีความชอบและการปรับเงินเดือน',
    '2025-01-01',
    '2025-03-31',
    '2025-04-15',
    'active',
    (SELECT id FROM users WHERE email = 'hr@company.com' LIMIT 1)
  );

-- Sample evaluation criteria
INSERT INTO evaluation_criteria (round_id, category, criteria_name, description, max_score, weight, display_order)
VALUES 
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    'ความรู้ความสามารถ',
    'ความรู้ในงานที่รับผิดชอบ',
    'มีความรู้ความเข้าใจในงานที่รับผิดชอบเป็นอย่างดี',
    5, 1.5, 1
  ),
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    'ความรู้ความสามารถ',
    'ทักษะการแก้ปัญหา',
    'สามารถแก้ไขปัญหาที่เกิดขึ้นได้อย่างมีประสิทธิภาพ',
    5, 1.5, 2
  ),
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    'คุณภาพงาน',
    'ความถูกต้องแม่นยำ',
    'งานที่ส่งมอบมีความถูกต้องแม่นยำ',
    5, 2.0, 3
  ),
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    'คุณภาพงาน',
    'ความรวดเร็วในการทำงาน',
    'สามารถทำงานได้รวดเร็วตามกำหนดเวลา',
    5, 1.5, 4
  ),
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    'พฤติกรรมการทำงาน',
    'ความรับผิดชอบ',
    'มีความรับผิดชอบต่อหน้าที่ที่ได้รับมอบหมาย',
    5, 2.0, 5
  ),
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    'พฤติกรรมการทำงาน',
    'การทำงานเป็นทีม',
    'สามารถทำงานร่วมกับผู้อื่นได้เป็นอย่างดี',
    5, 1.5, 6
  );

-- Sample evaluator assignments
INSERT INTO evaluator_assignments (round_id, evaluatee_id, evaluator_id, assigned_by, status)
VALUES 
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    (SELECT id FROM users WHERE email = 'john@company.com'),
    (SELECT id FROM users WHERE email = 'eval1@company.com'),
    (SELECT id FROM users WHERE email = 'hr@company.com'),
    'pending'
  ),
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    (SELECT id FROM users WHERE email = 'john@company.com'),
    (SELECT id FROM users WHERE email = 'eval2@company.com'),
    (SELECT id FROM users WHERE email = 'hr@company.com'),
    'pending'
  ),
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    (SELECT id FROM users WHERE email = 'jane@company.com'),
    (SELECT id FROM users WHERE email = 'eval1@company.com'),
    (SELECT id FROM users WHERE email = 'hr@company.com'),
    'pending'
  ),
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    (SELECT id FROM users WHERE email = 'jane@company.com'),
    (SELECT id FROM users WHERE email = 'eval3@company.com'),
    (SELECT id FROM users WHERE email = 'hr@company.com'),
    'pending'
  ),
  (
    (SELECT id FROM evaluation_rounds LIMIT 1),
    (SELECT id FROM users WHERE email = 'bob@company.com'),
    (SELECT id FROM users WHERE email = 'eval2@company.com'),
    (SELECT id FROM users WHERE email = 'hr@company.com'),
    'pending'
  );
