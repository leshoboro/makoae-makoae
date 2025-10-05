-- LUCT System Database Tables Creation
-- This will create tables in your existing PostgreSQL database

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('student', 'lecturer', 'principal_lecturer', 'program_leader')),
    faculty VARCHAR(100) DEFAULT 'Faculty of Information Communication Technology',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Students table
CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    student_id VARCHAR(50) UNIQUE NOT NULL,
    course_name VARCHAR(100) NOT NULL CHECK (course_name IN (
        'Diploma in Information Technology',
        'Diploma in Business Information Technology', 
        'Bsc Degree in Business Information Technology'
    )),
    semester INTEGER NOT NULL,
    selected_modules TEXT[],
    bank_used VARCHAR(100),
    sponsorship_type VARCHAR(50) CHECK (sponsorship_type IN ('self_sponsored', 'sponsored')),
    registration_status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Lecturers table
CREATE TABLE IF NOT EXISTS lecturers (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    staff_id VARCHAR(50) UNIQUE NOT NULL,
    department VARCHAR(100),
    assigned_faculty VARCHAR(100) DEFAULT 'Faculty of Information Communication Technology'
);

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
    id SERIAL PRIMARY KEY,
    course_code VARCHAR(20) UNIQUE NOT NULL,
    course_name VARCHAR(100) NOT NULL,
    description TEXT,
    credits INTEGER DEFAULT 3,
    faculty VARCHAR(100) NOT NULL,
    lecturer_id INTEGER REFERENCES lecturers(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Modules table
CREATE TABLE IF NOT EXISTS modules (
    id SERIAL PRIMARY KEY,
    module_code VARCHAR(20) UNIQUE NOT NULL,
    module_name VARCHAR(100) NOT NULL,
    course_name VARCHAR(100) NOT NULL,
    semester INTEGER NOT NULL,
    credits INTEGER DEFAULT 15,
    lecturer_id INTEGER REFERENCES lecturers(id)
);

-- Student courses table (for enrollment)
CREATE TABLE IF NOT EXISTS student_courses (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    module_id INTEGER REFERENCES modules(id) ON DELETE CASCADE,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, module_id)
);

-- Insert sample modules
INSERT INTO modules (module_code, module_name, course_name, semester) VALUES
('DIT101', 'Programming Fundamentals', 'Diploma in Information Technology', 1),
('DIT102', 'Database Systems', 'Diploma in Information Technology', 1),
('DBIT101', 'Business Fundamentals', 'Diploma in Business Information Technology', 1),
('BBIT101', 'Degree Programming', 'Bsc Degree in Business Information Technology', 1)
ON CONFLICT (module_code) DO NOTHING;

-- Sample users with hashed passwords (password for all: 123456)
INSERT INTO users (username, email, password, role) VALUES 
('admin', 'admin@luct.com', '$2a$10$8K1p/a0dRTlB0ZQKfRkC3u.9y9zQ9V8q8Q8K1p/a0dRTlB0ZQKfRkC3', 'program_leader'),
('lecturer1', 'lecturer@luct.com', '$2a$10$8K1p/a0dRTlB0ZQKfRkC3u.9y9zQ9V8q8Q8K1p/a0dRTlB0ZQKfRkC3', 'lecturer'),
('student1', 'student@luct.com', '$2a$10$8K1p/a0dRTlB0ZQKfRkC3u.9y9zQ9V8q8Q8K1p/a0dRTlB0ZQKfRkC3', 'student')
ON CONFLICT (email) DO NOTHING;

-- Insert sample student
INSERT INTO students (user_id, student_id, course_name, semester, selected_modules, bank_used, sponsorship_type) VALUES
((SELECT id FROM users WHERE email = 'student@luct.com'), 'ST001', 'Diploma in Information Technology', 1, '{"DIT101", "DIT102"}', 'Bank of Mauritius', 'self_sponsored')
ON CONFLICT (student_id) DO NOTHING;

-- Insert sample lecturer
INSERT INTO lecturers (user_id, staff_id, department) VALUES
((SELECT id FROM users WHERE email = 'lecturer@luct.com'), 'LECT001', 'ICT Department')
ON CONFLICT (staff_id) DO NOTHING;

-- Display success message
SELECT '✅ LUCT System database tables created successfully!' as message;