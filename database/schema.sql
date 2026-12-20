-- =====================================================================
-- DreamPixel Technology (dreampixeltechnology.in)
-- MySQL 8.0 / MariaDB 10.6+ Schema for Hostinger phpMyAdmin Import
-- Engine: InnoDB | Charset: utf8mb4 | Money: DECIMAL(10,2)
-- Dynamic images store Cloudflare R2 PUBLIC URLs only (never BLOBs).
-- =====================================================================

SET NAMES utf8mb4;
SET time_zone = '+05:30';

-- 1. Users (RBAC: admin, shopkeeper, client)
CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(191) NOT NULL,
  phone VARCHAR(20) NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'shopkeeper', 'client') NOT NULL DEFAULT 'client',
  vendor_approved TINYINT(1) NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email),
  KEY idx_users_role_active (role, is_active),
  KEY idx_users_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Database Sessions (NextAuth server-verified revocable sessions)
CREATE TABLE IF NOT EXISTS sessions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  session_token VARCHAR(128) NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  role ENUM('admin', 'shopkeeper', 'client') NOT NULL,
  expires_at DATETIME NOT NULL,
  user_agent VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_seen_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_sessions_token (session_token),
  KEY idx_sessions_user_id (user_id),
  KEY idx_sessions_expires_at (expires_at),
  CONSTRAINT fk_sessions_user
    FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Digital Shop Products (image_url stores Cloudflare R2 public URL)
CREATE TABLE IF NOT EXISTS products (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  vendor_id BIGINT UNSIGNED NULL,
  slug VARCHAR(191) NOT NULL,
  title VARCHAR(180) NOT NULL,
  short_description VARCHAR(320) NOT NULL,
  description LONGTEXT NOT NULL,
  category ENUM('psd_actions', 'excel_sheets', 'ai_agents', 'templates', 'software_license') NOT NULL,
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  compare_price DECIMAL(10,2) NULL,
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  image_url VARCHAR(500) NULL COMMENT 'Cloudflare R2 public WebP preview URL',
  download_r2_key VARCHAR(255) NULL COMMENT 'Private R2 object key for signed downloads',
  app_slug VARCHAR(100) NULL COMMENT 'Linked subdomain app slug if product issues a license key',
  license_credits INT UNSIGNED NULL,
  license_duration_days INT UNSIGNED NULL,
  file_format VARCHAR(80) NULL,
  status ENUM('draft', 'pending_review', 'published', 'archived') NOT NULL DEFAULT 'draft',
  featured TINYINT(1) NOT NULL DEFAULT 0,
  sales_count INT UNSIGNED NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_products_slug (slug),
  KEY idx_products_category_status (category, status, created_at),
  KEY idx_products_vendor_status (vendor_id, status),
  KEY idx_products_featured_status (featured, status),
  CONSTRAINT fk_products_vendor
    FOREIGN KEY (vendor_id) REFERENCES users (id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Orders (Razorpay & Cashfree server-verified transactions)
CREATE TABLE IF NOT EXISTS orders (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_number VARCHAR(40) NOT NULL,
  user_id BIGINT UNSIGNED NULL,
  product_id BIGINT UNSIGNED NOT NULL,
  buyer_name VARCHAR(120) NOT NULL,
  buyer_email VARCHAR(191) NOT NULL,
  buyer_phone VARCHAR(20) NULL,
  gateway ENUM('razorpay', 'cashfree') NOT NULL,
  gateway_order_id VARCHAR(120) NOT NULL,
  gateway_payment_id VARCHAR(120) NULL,
  gateway_signature VARCHAR(255) NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  status ENUM('pending', 'paid', 'failed', 'refunded') NOT NULL DEFAULT 'pending',
  paid_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_orders_order_number (order_number),
  UNIQUE KEY uq_orders_gateway_order_id (gateway_order_id),
  KEY idx_orders_user_status (user_id, status, created_at),
  KEY idx_orders_status_created (status, created_at),
  KEY idx_orders_product_id (product_id),
  CONSTRAINT fk_orders_user
    FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_orders_product
    FOREIGN KEY (product_id) REFERENCES products (id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Central License Keys (consumed by subdomain apps e.g. idcard.dreampixeltechnology.in)
CREATE TABLE IF NOT EXISTS licenses (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  license_key VARCHAR(64) NOT NULL,
  app_slug VARCHAR(100) NOT NULL,
  user_id BIGINT UNSIGNED NULL,
  order_id BIGINT UNSIGNED NULL,
  status ENUM('active', 'expired', 'revoked') NOT NULL DEFAULT 'active',
  remaining_credits INT UNSIGNED NOT NULL DEFAULT 0,
  max_devices SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  expires_at DATETIME NULL,
  last_verified_at DATETIME NULL,
  notes VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_licenses_key (license_key),
  KEY idx_licenses_key_app (license_key, app_slug),
  KEY idx_licenses_user_status (user_id, status),
  KEY idx_licenses_order_id (order_id),
  KEY idx_licenses_app_status (app_slug, status, created_at),
  CONSTRAINT fk_licenses_user
    FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_licenses_order
    FOREIGN KEY (order_id) REFERENCES orders (id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. SEO Blog Articles (thumbnail_url stores Cloudflare R2 public URL)
CREATE TABLE IF NOT EXISTS blogs (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  author_id BIGINT UNSIGNED NULL,
  slug VARCHAR(191) NOT NULL,
  title VARCHAR(220) NOT NULL,
  excerpt VARCHAR(360) NOT NULL,
  content LONGTEXT NOT NULL,
  category ENUM('digital_marketing', 'csc_cyber', 'sarkari_jobs', 'tutorials') NOT NULL,
  thumbnail_url VARCHAR(500) NULL COMMENT 'Cloudflare R2 public WebP thumbnail URL',
  meta_title VARCHAR(180) NOT NULL,
  meta_description VARCHAR(320) NOT NULL,
  read_time_minutes TINYINT UNSIGNED NOT NULL DEFAULT 5,
  status ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
  published_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_blogs_slug (slug),
  KEY idx_blogs_category_status (category, status, published_at),
  KEY idx_blogs_status_created (status, created_at),
  KEY idx_blogs_author_id (author_id),
  CONSTRAINT fk_blogs_author
    FOREIGN KEY (author_id) REFERENCES users (id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Service & Contact Inquiries
CREATE TABLE IF NOT EXISTS service_inquiries (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  reference_code VARCHAR(32) NOT NULL,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(191) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  business_name VARCHAR(160) NULL,
  service_type ENUM('digital_marketing', 'website_development', 'ai_automation', 'data_entry', 'software_licensing', 'general') NOT NULL,
  budget_band VARCHAR(60) NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'contacted', 'in_progress', 'closed') NOT NULL DEFAULT 'new',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_inquiries_ref (reference_code),
  KEY idx_inquiries_status_created (status, created_at),
  KEY idx_inquiries_service_type (service_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
