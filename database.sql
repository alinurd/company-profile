-- Create database
CREATE DATABASE IF NOT EXISTS company_profile;
USE company_profile;

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create posts table
CREATE TABLE IF NOT EXISTS posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  content LONGTEXT NOT NULL,
  image VARCHAR(255),
  published BOOLEAN DEFAULT FALSE,
  category_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Insert sample categories
INSERT INTO categories (name) VALUES
('Technology'),
('Business'),
('Design'),
('Marketing');

-- Insert sample posts
INSERT INTO posts (title, slug, content, image, published, category_id) VALUES
('Getting Started with Next.js', 'getting-started-nextjs', 'Next.js is a React framework that makes building web applications easier and faster. It provides features like server-side rendering, static site generation, and API routes out of the box.', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop', TRUE, 1),
('Best Practices for Web Design', 'best-practices-web-design', 'In this article, we explore the best practices for modern web design. From responsive layouts to accessibility, we cover everything you need to know to create beautiful and functional websites.', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop', TRUE, 3),
('The Future of Digital Marketing', 'future-digital-marketing', 'Digital marketing continues to evolve. Discover the latest trends, tools, and strategies that will shape the future of online marketing in 2025 and beyond.', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop', TRUE, 4),
('Building Scalable Applications', 'building-scalable-apps', 'Learn the principles and patterns for building applications that can grow with your business. From database optimization to microservices, we cover the key concepts.', 'https://images.unsplash.com/photo-1460925895917-adf4078cead0?w=800&h=400&fit=crop', FALSE, 1);

-- Create index for faster queries
CREATE INDEX idx_posts_category_id ON posts(category_id);
CREATE INDEX idx_posts_slug ON posts(slug);
CREATE INDEX idx_posts_published ON posts(published);
