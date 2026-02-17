-- Create database using ATU student ID
CREATE DATABASE IF NOT EXISTS G00474383;
-- Select database
USE G00474383;
-- Create products table to store shop product information
CREATE TABLE IF NOT EXISTS products (
id INT AUTO_INCREMENT PRIMARY KEY, 
name VARCHAR(100) NOT NULL, 
price DECIMAL(10,2) NOT NULL, 
image VARCHAR(255) NOT NULL, 
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert initial product data into products table
INSERT INTO products (name, price, image) VALUES 
('Laptop', 899.99, '/images/laptop.jpg'),
('Smartphone', 499.99, '/images/phone.jpg'),
('Headphones', 99.99, '/images/headphones.jpg');