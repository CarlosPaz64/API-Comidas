-- QUERY PARA LA CREACIÓN DE LA BASE DE DATOS
-- DE LA APLICACIÓN PARA PEDIR COMIDA EN EL CEDIS

-- Comando para crear la base de datos 
-- de la aplicación para pedir comidas
CREATE DATABASE IF NOT EXISTS comidas_cedis;

-- DROP DATABASE comidas_cedis;

-- Instrucción para utilizar la base de datos recién creada 
USE comidas_cedis;

-- Tabla de los usuarios 
-- Se declara si es admin o no
CREATE TABLE IF NOT EXISTS usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  area VARCHAR(50) NOT NULL UNIQUE,
  es_admin BOOLEAN DEFAULT FALSE,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla para crear, mostrar, editar y eliminar 
-- menús de la semana
CREATE TABLE IF NOT EXISTS menu_semanal (
    id_menu INT AUTO_INCREMENT PRIMARY KEY,
    fecha_inicio DATE NOT NULL,
    lunes_desayuno VARCHAR(255),
    lunes_comida VARCHAR(255),
    martes_desayuno VARCHAR(255),
    martes_comida VARCHAR(255),
    miercoles_desayuno VARCHAR(255),
    miercoles_comida VARCHAR(255),
    jueves_desayuno VARCHAR(255),
    jueves_comida VARCHAR(255),
    viernes_desayuno VARCHAR(255),
    viernes_comida VARCHAR(255),
    sabado_comida VARCHAR(255),
    domingo_comida VARCHAR(255),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de un pedido
-- por área al día
CREATE TABLE IF NOT EXISTS pedidos (
  id_pedido INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  fecha DATE NOT NULL,
  desayunos INT NOT NULL CHECK (desayunos BETWEEN 0 AND 300),
  comidas INT NOT NULL CHECK (comidas BETWEEN 0 AND 300),
  estado ENUM('ACTIVO', 'PENDIENTE_CAMBIO', 'CANCELADO') DEFAULT 'ACTIVO',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  UNIQUE KEY uniq_pedido_area_dia (id_usuario, fecha),

  CONSTRAINT fk_pedido_usuario
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

-- Tabla para solicitar cambios en el pedido
CREATE TABLE IF NOT EXISTS solicitudes_cambio (
  id_solicitud INT AUTO_INCREMENT PRIMARY KEY,
  id_pedido INT NOT NULL,
  nuevos_desayunos INT,
  nuevas_comidas INT,
  aprobado BOOLEAN DEFAULT NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_solicitud_pedido
    FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido)
);

-- Tabla del PIN dinámico cambiado por sistemas
CREATE TABLE IF NOT EXISTS admin_pin (
  fecha DATE PRIMARY KEY,
  pin_hash VARCHAR(255) NOT NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserts de todas las áreas 
INSERT INTO usuarios (area, es_admin) VALUES
('Expedición', false),
('Preparación', false),
('Recibo', false),
('Stock', false),
('RH', false),
('Administración', false),
('Gerencia', false),
('Sistemas', false),
('Prevención', false),
('Tráfico', false),
('Higiene y Seguridad', false);

-- Insert del usuario administrador de la aplicación
INSERT INTO usuarios (area, es_admin)
VALUES ('ADMIN', true);

-- Tabla de configuración
-- Para combinar el patrón Observer con la base de datos y sus cambios
CREATE TABLE IF NOT EXISTS configuracion (
  clave VARCHAR(50) PRIMARY KEY,
  valor VARCHAR(255) NOT NULL,
  actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert para bloquear la app
INSERT IGNORE INTO configuracion (clave, valor)
VALUES ('app_bloqueada', 'false');