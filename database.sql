CREATE DATABASE IF NOT EXISTS book_fair CHARACTER SET utf8mb4;
USE book_fair;

CREATE TABLE books (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100), author VARCHAR(100), category VARCHAR(30), price INT, featured TINYINT DEFAULT 0
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_number INT, name VARCHAR(60), phone CHAR(11), method VARCHAR(10), address VARCHAR(200), pickup_day VARCHAR(10), total INT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL, book_id INT NULL, title VARCHAR(100), price INT NULL, quantity INT, FOREIGN KEY (order_id) REFERENCES orders(id), FOREIGN KEY (book_id) REFERENCES books(id)
);

CREATE TABLE requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100), author VARCHAR(100), language VARCHAR(10), category VARCHAR(30), notes VARCHAR(300), quantity INT, method VARCHAR(10), name VARCHAR(60), phone CHAR(11), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60), email VARCHAR(100), message VARCHAR(500), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO books (id, title, author, category, price, featured) VALUES
(1, 'Nights in the Old City', 'Nour Hassan', 'Novels', 150, 1),
(2, 'The Last Letter', 'Salma Fathy', 'Novels', 130, 0),
(3, 'Space Explained', 'Omar Reda', 'Science', 180, 1),
(4, 'How Plants Live', 'Mona Saleh', 'Science', 140, 0),
(5, 'The Little Fox', 'Laila Samir', 'Children''s', 80, 1),
(6, 'Colors and Shapes', 'Hana Mostafa', 'Children''s', 70, 0),
(7, 'Math Practice Book', 'Edu Team', 'School books', 95, 1),
(8, 'English Grammar Made Easy', 'Sara Kamal', 'School books', 110, 0),
(9, 'Desert Winds', 'Youssef Adel', 'Novels', 160, 0),
(10, 'The Human Body', 'Dina Farouk', 'Science', 170, 0),
(11, 'Zoo Alphabet', 'Tarek Nabil', 'Children''s', 75, 0),
(12, 'Physics for Secondary School', 'Edu Team', 'School books', 120, 0);
