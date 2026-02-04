-- =====================================================
-- SCRIPT SQL PARA DB-ECOSISTEMA
-- Tablas adicionales para Dragon Dojo Landing Page
-- =====================================================

USE `db-ecosistema`;

-- Tabla de Instructores/Entrenadores
CREATE TABLE IF NOT EXISTS `instructors` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(200) NOT NULL,
    `last_name` VARCHAR(300) NOT NULL,
    `specialty` VARCHAR(255) NOT NULL COMMENT 'Especialidad del instructor (ej: Karate, Kung Fu, etc.)',
    `belt_level` VARCHAR(50) COMMENT 'Nivel de cinturón (ej: Cinturón Negro 5° Dan)',
    `bio` TEXT COMMENT 'Biografía del instructor',
    `photo` VARCHAR(255) COMMENT 'Ruta de la foto del instructor',
    `email` TEXT,
    `phone` VARCHAR(20),
    `experience_years` INT(11) DEFAULT 0 COMMENT 'Años de experiencia',
    `certifications` TEXT COMMENT 'Certificaciones (JSON o texto)',
    `social_media_facebook` VARCHAR(255),
    `social_media_instagram` VARCHAR(255),
    `social_media_twitter` VARCHAR(255),
    `status` ENUM('active', 'inactive') DEFAULT 'active',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_specialty` (`specialty`),
    INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Disciplinas/Artes Marciales
CREATE TABLE IF NOT EXISTS `disciplines` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(200) NOT NULL COMMENT 'Nombre de la disciplina (ej: Karate, Kung Fu)',
    `slug` VARCHAR(200) NOT NULL COMMENT 'URL amigable',
    `description` TEXT COMMENT 'Descripción completa de la disciplina',
    `short_description` VARCHAR(500) COMMENT 'Descripción corta para listados',
    `cover_image` VARCHAR(255) COMMENT 'Imagen principal de la disciplina',
    `icon` VARCHAR(255) COMMENT 'Icono o logo de la disciplina',
    `difficulty_level` ENUM('beginner', 'intermediate', 'advanced', 'all') DEFAULT 'all',
    `min_age` INT(11) DEFAULT 5 COMMENT 'Edad mínima recomendada',
    `max_age` INT(11) DEFAULT NULL COMMENT 'Edad máxima (NULL = sin límite)',
    `duration_minutes` INT(11) DEFAULT 60 COMMENT 'Duración de la clase en minutos',
    `benefits` TEXT COMMENT 'Beneficios de la disciplina (JSON o texto)',
    `requirements` TEXT COMMENT 'Requisitos para inscribirse',
    `status` ENUM('active', 'inactive', 'coming_soon') DEFAULT 'active',
    `order_display` INT(11) DEFAULT 0 COMMENT 'Orden de visualización',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `unique_slug` (`slug`),
    INDEX `idx_status` (`status`),
    INDEX `idx_order` (`order_display`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Eventos
CREATE TABLE IF NOT EXISTS `events` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(300) NOT NULL,
    `slug` VARCHAR(300) NOT NULL,
    `description` TEXT,
    `event_type` ENUM('tournament', 'seminar', 'workshop', 'demonstration', 'ceremony', 'other') DEFAULT 'other',
    `event_date` DATE NOT NULL,
    `event_time` TIME NOT NULL,
    `end_date` DATE,
    `end_time` TIME,
    `location` VARCHAR(500) COMMENT 'Ubicación del evento',
    `address` TEXT,
    `cover_image` VARCHAR(255),
    `max_participants` INT(11) DEFAULT NULL COMMENT 'Máximo de participantes (NULL = sin límite)',
    `current_participants` INT(11) DEFAULT 0,
    `price` DECIMAL(10,2) DEFAULT 0.00,
    `registration_required` BOOLEAN DEFAULT TRUE,
    `registration_deadline` DATE,
    `status` ENUM('upcoming', 'ongoing', 'completed', 'cancelled') DEFAULT 'upcoming',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `unique_slug` (`slug`),
    INDEX `idx_event_date` (`event_date`),
    INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Planes de Precios/Membresías
CREATE TABLE IF NOT EXISTS `pricing_plans` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(200) NOT NULL COMMENT 'Nombre del plan (ej: Básico, Premium)',
    `description` TEXT,
    `price` DECIMAL(10,2) NOT NULL,
    `currency` VARCHAR(10) DEFAULT 'USD',
    `billing_period` ENUM('monthly', 'quarterly', 'semi_annual', 'annual', 'one_time') DEFAULT 'monthly',
    `duration_months` INT(11) DEFAULT 1,
    `features` TEXT COMMENT 'Características del plan (JSON)',
    `max_classes_per_week` INT(11) DEFAULT NULL COMMENT 'Número máximo de clases por semana',
    `disciplines_included` TEXT COMMENT 'IDs de disciplinas incluidas (JSON)',
    `is_popular` BOOLEAN DEFAULT FALSE COMMENT 'Marcar como plan destacado',
    `trial_days` INT(11) DEFAULT 0 COMMENT 'Días de prueba gratis',
    `status` ENUM('active', 'inactive') DEFAULT 'active',
    `order_display` INT(11) DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Horarios/Clases
CREATE TABLE IF NOT EXISTS `schedules` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `discipline_id` INT(11) NOT NULL,
    `instructor_id` INT(11),
    `day_of_week` ENUM('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday') NOT NULL,
    `start_time` TIME NOT NULL,
    `end_time` TIME NOT NULL,
    `location` VARCHAR(255) COMMENT 'Sala o ubicación específica',
    `max_students` INT(11) DEFAULT 20,
    `current_students` INT(11) DEFAULT 0,
    `level` ENUM('beginner', 'intermediate', 'advanced', 'all') DEFAULT 'all',
    `status` ENUM('active', 'inactive', 'cancelled') DEFAULT 'active',
    `notes` TEXT,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    FOREIGN KEY (`discipline_id`) REFERENCES `disciplines`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`instructor_id`) REFERENCES `instructors`(`id`) ON DELETE SET NULL,
    INDEX `idx_day_of_week` (`day_of_week`),
    INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Inscripciones de Estudiantes a Clases
CREATE TABLE IF NOT EXISTS `enrollments` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `client_id` INT(11) NOT NULL,
    `discipline_id` INT(11) NOT NULL,
    `pricing_plan_id` INT(11),
    `enrollment_date` DATE NOT NULL,
    `start_date` DATE NOT NULL,
    `end_date` DATE,
    `status` ENUM('active', 'inactive', 'suspended', 'completed') DEFAULT 'active',
    `payment_status` ENUM('pending', 'paid', 'overdue', 'cancelled') DEFAULT 'pending',
    `notes` TEXT,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`discipline_id`) REFERENCES `disciplines`(`id`) ON DELETE RESTRICT,
    FOREIGN KEY (`pricing_plan_id`) REFERENCES `pricing_plans`(`id`) ON DELETE SET NULL,
    INDEX `idx_client_status` (`client_id`, `status`),
    INDEX `idx_enrollment_date` (`enrollment_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Asistencias
CREATE TABLE IF NOT EXISTS `attendances` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `client_id` INT(11) NOT NULL,
    `schedule_id` INT(11) NOT NULL,
    `attendance_date` DATE NOT NULL,
    `check_in_time` TIME,
    `check_out_time` TIME,
    `status` ENUM('present', 'absent', 'late', 'excused') DEFAULT 'present',
    `notes` TEXT,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`schedule_id`) REFERENCES `schedules`(`id`) ON DELETE CASCADE,
    UNIQUE KEY `unique_attendance` (`client_id`, `schedule_id`, `attendance_date`),
    INDEX `idx_attendance_date` (`attendance_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Inscripciones a Eventos
CREATE TABLE IF NOT EXISTS `event_registrations` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `event_id` INT(11) NOT NULL,
    `client_id` INT(11) NOT NULL,
    `registration_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `status` ENUM('registered', 'confirmed', 'cancelled', 'attended') DEFAULT 'registered',
    `payment_status` ENUM('pending', 'paid', 'refunded') DEFAULT 'pending',
    `amount_paid` DECIMAL(10,2) DEFAULT 0.00,
    `notes` TEXT,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE,
    UNIQUE KEY `unique_registration` (`event_id`, `client_id`),
    INDEX `idx_registration_date` (`registration_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Galería de Imágenes
CREATE TABLE IF NOT EXISTS `gallery_images` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(300),
    `description` TEXT,
    `file_path` VARCHAR(500) NOT NULL COMMENT 'Ruta del archivo en el servidor',
    `file_name` VARCHAR(255) NOT NULL,
    `file_size` INT(11) COMMENT 'Tamaño en bytes',
    `mime_type` VARCHAR(100),
    `image_type` ENUM('discipline', 'event', 'instructor', 'facility', 'other') DEFAULT 'other',
    `related_id` INT(11) COMMENT 'ID relacionado (discipline_id, event_id, etc.)',
    `alt_text` VARCHAR(500) COMMENT 'Texto alternativo para SEO',
    `order_display` INT(11) DEFAULT 0,
    `is_featured` BOOLEAN DEFAULT FALSE,
    `uploaded_by` INT(11) COMMENT 'ID del usuario que subió la imagen',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_image_type` (`image_type`),
    INDEX `idx_related_id` (`related_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Configuraciones del Sitio
CREATE TABLE IF NOT EXISTS `site_settings` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `setting_key` VARCHAR(100) NOT NULL,
    `setting_value` TEXT,
    `setting_type` ENUM('text', 'number', 'boolean', 'json', 'image') DEFAULT 'text',
    `category` VARCHAR(50) DEFAULT 'general',
    `description` VARCHAR(500),
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `unique_setting_key` (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Testimonios/Reviews
CREATE TABLE IF NOT EXISTS `testimonials` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `client_id` INT(11),
    `name` VARCHAR(200) NOT NULL COMMENT 'Nombre a mostrar (si no hay client_id)',
    `rating` INT(11) DEFAULT 5 CHECK (`rating` >= 1 AND `rating` <= 5),
    `comment` TEXT NOT NULL,
    `photo` VARCHAR(255),
    `discipline_id` INT(11) COMMENT 'Disciplina relacionada',
    `is_featured` BOOLEAN DEFAULT FALSE,
    `is_approved` BOOLEAN DEFAULT FALSE,
    `status` ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`discipline_id`) REFERENCES `disciplines`(`id`) ON DELETE SET NULL,
    INDEX `idx_status` (`status`),
    INDEX `idx_is_approved` (`is_approved`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Newsletter/Suscripciones
CREATE TABLE IF NOT EXISTS `newsletter_subscriptions` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(255) NOT NULL,
    `name` VARCHAR(200),
    `status` ENUM('active', 'unsubscribed', 'bounced') DEFAULT 'active',
    `subscription_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `unsubscribe_date` TIMESTAMP NULL,
    `source` VARCHAR(100) COMMENT 'De dónde se suscribió',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `unique_email` (`email`),
    INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Tabla de Contacto/Mensajes
CREATE TABLE IF NOT EXISTS `contact_messages` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(200) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(20),
    `subject` VARCHAR(300),
    `message` TEXT NOT NULL,
    `status` ENUM('new', 'read', 'replied', 'archived') DEFAULT 'new',
    `ip_address` VARCHAR(45),
    `user_agent` TEXT,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_status` (`status`),
    INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- =====================================================
-- DATOS DE EJEMPLO (OPCIONAL)
-- =====================================================

-- Insertar disciplinas de ejemplo
INSERT INTO `disciplines` (`name`, `slug`, `description`, `short_description`, `difficulty_level`, `min_age`, `duration_minutes`, `status`, `order_display`) VALUES
('Karate', 'karate', 'Arte marcial japonés que enfatiza técnicas de golpe utilizando puñetazos, patadas, rodillazos, codazos y técnicas de mano abierta.', 'Arte marcial japonés enfocado en golpes y defensa personal.', 'all', 6, 60, 'active', 1),
('Kung Fu', 'kung-fu', 'Arte marcial chino tradicional que incluye una amplia variedad de estilos de lucha.', 'Arte marcial chino con diversos estilos y técnicas.', 'all', 7, 60, 'active', 2),
('Taekwondo', 'taekwondo', 'Arte marcial coreano conocido por sus técnicas de patadas altas y rápidas.', 'Arte marcial coreano especializado en patadas.', 'all', 5, 60, 'active', 3),
('Judo', 'judo', 'Arte marcial japonés que se centra en lanzamientos y técnicas de agarre.', 'Arte marcial japonés de lanzamientos y control.', 'all', 6, 60, 'active', 4);

-- Insertar instructores de ejemplo
INSERT INTO `instructors` (`name`, `last_name`, `specialty`, `belt_level`, `email`, `phone`, `experience_years`, `status`) VALUES
('Juan', 'Pérez', 'Karate', 'Cinturón Negro 5° Dan', 'juan.perez@dragondojo.com', '555-0101', 15, 'active'),
('María', 'González', 'Kung Fu', 'Maestro 4° Nivel', 'maria.gonzalez@dragondojo.com', '555-0102', 12, 'active'),
('Carlos', 'Rodríguez', 'Taekwondo', 'Cinturón Negro 4° Dan', 'carlos.rodriguez@dragondojo.com', '555-0103', 10, 'active');

-- Insertar planes de precios de ejemplo
INSERT INTO `pricing_plans` (`name`, `description`, `price`, `billing_period`, `max_classes_per_week`, `is_popular`, `status`, `order_display`) VALUES
('Plan Básico', 'Ideal para principiantes. Acceso a 2 clases por semana.', 49.99, 'monthly', 2, FALSE, 'active', 1),
('Plan Estándar', 'Perfecto para practicantes regulares. Acceso a 3 clases por semana.', 79.99, 'monthly', 3, TRUE, 'active', 2),
('Plan Premium', 'Para estudiantes dedicados. Clases ilimitadas y beneficios exclusivos.', 119.99, 'monthly', NULL, FALSE, 'active', 3);

-- Insertar eventos de ejemplo
INSERT INTO `events` (`title`, `slug`, `description`, `event_type`, `event_date`, `event_time`, `location`, `price`, `status`) VALUES
('Torneo Regional de Karate', 'torneo-regional-karate', 'Torneo anual de karate para todas las edades y niveles.', 'tournament', '2026-03-15', '09:00:00', 'Gimnasio Principal', 20.00, 'upcoming'),
('Seminario de Defensa Personal', 'seminario-defensa-personal', 'Aprende técnicas prácticas de defensa personal con expertos internacionales.', 'seminar', '2026-04-20', '14:00:00', 'Sala de Entrenamiento A', 35.00, 'upcoming');

-- =====================================================
-- FIN DEL SCRIPT
-- =====================================================
