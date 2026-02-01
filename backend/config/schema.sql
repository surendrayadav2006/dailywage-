-- CREATE DATABASE
CREATE DATABASE IF NOT EXISTS dailywage;
USE dailywage;

-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(15) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('seeker', 'provider') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_phone (phone),
  INDEX idx_role (role)
);

-- SEEKERS TABLE (Workers)
CREATE TABLE IF NOT EXISTS seekers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  expected_wage DECIMAL(10, 2) NOT NULL,
  hours_availability ENUM('Full day', 'Half day', 'Custom') NOT NULL,
  custom_hours INT DEFAULT NULL,
  location VARCHAR(255) NOT NULL,
  experience ENUM('Less than 1 year', '1-3 years', '3+ years') DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_location (location),
  INDEX idx_expected_wage (expected_wage)
);

-- SEEKER WORK TYPES (Many-to-Many)
CREATE TABLE IF NOT EXISTS seeker_work_types (
  id INT AUTO_INCREMENT PRIMARY KEY,
  seeker_id INT NOT NULL,
  work_type ENUM(
    'Agriculture Labour',
    'Construction',
    'Plumbing',
    'Electrical',
    'Painting',
    'Housekeeping',
    'Delivery',
    'Repair Work'
  ) NOT NULL,
  FOREIGN KEY (seeker_id) REFERENCES seekers(id) ON DELETE CASCADE,
  INDEX idx_seeker_id (seeker_id)
);

-- SEEKER AVAILABLE DAYS (Many-to-Many)
CREATE TABLE IF NOT EXISTS seeker_available_days (
  id INT AUTO_INCREMENT PRIMARY KEY,
  seeker_id INT NOT NULL,
  day ENUM('Today', 'Tomorrow', 'Weekdays', 'Weekends') NOT NULL,
  FOREIGN KEY (seeker_id) REFERENCES seekers(id) ON DELETE CASCADE,
  INDEX idx_seeker_id (seeker_id)
);

-- PROVIDERS TABLE (Employers)
CREATE TABLE IF NOT EXISTS providers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  work_type ENUM(
    'Agriculture Labour',
    'Construction',
    'Plumbing',
    'Electrical',
    'Painting',
    'Housekeeping',
    'Delivery',
    'Repair Work'
  ) NOT NULL,
  budget_per_day DECIMAL(10, 2) NOT NULL,
  workers_needed INT NOT NULL CHECK (workers_needed >= 1),
  working_hours ENUM('Half day', 'Full day', 'Custom') NOT NULL,
  custom_hours INT DEFAULT NULL,
  location VARCHAR(255) NOT NULL,
  work_description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_location (location),
  INDEX idx_budget (budget_per_day),
  INDEX idx_work_type (work_type)
);

-- BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  provider_id INT NOT NULL,
  seeker_id INT NOT NULL,
  status ENUM('pending', 'accepted', 'rejected', 'completed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE,
  FOREIGN KEY (seeker_id) REFERENCES seekers(id) ON DELETE CASCADE,
  INDEX idx_status (status)
);
