-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 07, 2026 at 04:55 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `pcms`
--

-- --------------------------------------------------------

--
-- Table structure for table `accountability_forms`
--

CREATE TABLE `accountability_forms` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `assignment_id` bigint(20) UNSIGNED NOT NULL,
  `form_number` varchar(50) NOT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `generated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `accountability_forms`
--

INSERT INTO `accountability_forms` (`id`, `assignment_id`, `form_number`, `payload`, `generated_at`, `created_at`, `updated_at`) VALUES
(1, 1, 'PAR-2026-000001', '{\"par_number\":\"PAR-2026-000001\",\"employee\":{\"id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"employee_id\":null,\"name\":\"Ronalyn S Paragas\",\"department\":\"Information  Technology\",\"role\":\"Requester\"},\"asset\":{\"id\":4,\"property_number\":\"BCP - IT - 2026-000145\",\"serial_number\":\"DELL7H4K92X1\",\"name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"acquisition_cost\":42500,\"qr_code_path\":\"assets\\/qr-4.png\",\"location\":\"IT Office - Room 204\",\"warranty_until\":\"2028-03-15\"},\"assignment\":{\"type\":\"permanent\",\"quantity\":1,\"assigned_at\":\"2026-10-08T00:00:00.000000Z\",\"due_date\":null,\"purpose\":\"Need\"},\"accountability_statement\":\"I, Ronalyn S Paragas, acknowledge receipt of Dell OptiPlex 7010 Desktop Computer with property number BCP - IT - 2026-000145 and serial number DELL7H4K92X1. I understand that I am accountable for its safekeeping, proper use, and return or clearance upon request.\",\"custodian_accountability_statement\":\"Custodian acknowledges the assignment and the employee\'s responsibility for the proper care and return of the asset.\"}', '2026-10-08 07:05:02', '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(2, 2, 'PAR-2026-000002', '{\"par_number\":\"PAR-2026-000002\",\"employee\":{\"id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"employee_id\":null,\"name\":\"Ronalyn S Paragas\",\"department\":\"Information  Technology\",\"role\":\"Requester\"},\"asset\":{\"id\":4,\"property_number\":\"BCP - IT - 2026-000145\",\"serial_number\":\"DELL7H4K92X1\",\"name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"acquisition_cost\":42500,\"qr_code_path\":\"assets\\/qr-4.png\",\"location\":\"IT Office - Room 204\",\"warranty_until\":\"2028-03-15\"},\"assignment\":{\"type\":\"permanent\",\"quantity\":1,\"assigned_at\":\"2026-10-08T00:00:00.000000Z\",\"due_date\":null,\"purpose\":\"Need\"},\"accountability_statement\":\"I, Ronalyn S Paragas, acknowledge receipt of Dell OptiPlex 7010 Desktop Computer with property number BCP - IT - 2026-000145 and serial number DELL7H4K92X1. I understand that I am accountable for its safekeeping, proper use, and return or clearance upon request.\",\"custodian_accountability_statement\":\"Custodian acknowledges the assignment and the employee\'s responsibility for the proper care and return of the asset.\"}', '2026-10-08 07:05:02', '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(3, 3, 'PAR-2026-000003', '{\"par_number\":\"PAR-2026-000003\",\"employee\":{\"id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"employee_id\":null,\"name\":\"Ronalyn S Paragas\",\"department\":\"Information  Technology\",\"role\":\"Requester\"},\"asset\":{\"id\":4,\"property_number\":\"BCP - IT - 2026-000145\",\"serial_number\":\"DELL7H4K92X1\",\"name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"acquisition_cost\":42500,\"qr_code_path\":\"assets\\/qr-4.png\",\"location\":\"IT Office - Room 204\",\"warranty_until\":\"2028-03-15\"},\"assignment\":{\"type\":\"permanent\",\"quantity\":1,\"assigned_at\":\"2026-10-08T00:00:00.000000Z\",\"due_date\":null,\"purpose\":\"Need\"},\"accountability_statement\":\"I, Ronalyn S Paragas, acknowledge receipt of Dell OptiPlex 7010 Desktop Computer with property number BCP - IT - 2026-000145 and serial number DELL7H4K92X1. I understand that I am accountable for its safekeeping, proper use, and return or clearance upon request.\",\"custodian_accountability_statement\":\"Custodian acknowledges the assignment and the employee\'s responsibility for the proper care and return of the asset.\"}', '2026-10-08 07:05:02', '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(4, 4, 'PAR-2026-000004', '{\"par_number\":\"PAR-2026-000004\",\"employee\":{\"id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"employee_id\":null,\"name\":\"Ronalyn S Paragas\",\"department\":\"Information  Technology\",\"role\":\"Requester\"},\"asset\":{\"id\":4,\"property_number\":\"BCP - IT - 2026-000145\",\"serial_number\":\"DELL7H4K92X1\",\"name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"acquisition_cost\":42500,\"qr_code_path\":\"assets\\/qr-4.png\",\"location\":\"IT Office - Room 204\",\"warranty_until\":\"2028-03-15\"},\"assignment\":{\"type\":\"permanent\",\"quantity\":1,\"assigned_at\":\"2026-10-08T00:00:00.000000Z\",\"due_date\":null,\"purpose\":\"For Room 210 replacement for broken pc\"},\"accountability_statement\":\"I, Ronalyn S Paragas, acknowledge receipt of Dell OptiPlex 7010 Desktop Computer with property number BCP - IT - 2026-000145 and serial number DELL7H4K92X1. I understand that I am accountable for its safekeeping, proper use, and return or clearance upon request.\",\"custodian_accountability_statement\":\"Custodian acknowledges the assignment and the employee\'s responsibility for the proper care and return of the asset.\"}', '2026-10-08 07:13:19', '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(5, 5, 'PAR-2026-000005', '{\"par_number\":\"PAR-2026-000005\",\"employee\":{\"id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"employee_id\":null,\"name\":\"Ronalyn S Paragas\",\"department\":\"Information  Technology\",\"role\":\"Requester\"},\"asset\":{\"id\":4,\"property_number\":\"BCP - IT - 2026-000145\",\"serial_number\":\"DELL7H4K92X1\",\"name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"acquisition_cost\":42500,\"qr_code_path\":\"assets\\/qr-4.png\",\"location\":\"IT Office - Room 204\",\"warranty_until\":\"2028-03-15\"},\"assignment\":{\"type\":\"permanent\",\"quantity\":1,\"assigned_at\":\"2026-10-08T00:00:00.000000Z\",\"due_date\":null,\"purpose\":\"For Room 210 replacement for broken pc\"},\"accountability_statement\":\"I, Ronalyn S Paragas, acknowledge receipt of Dell OptiPlex 7010 Desktop Computer with property number BCP - IT - 2026-000145 and serial number DELL7H4K92X1. I understand that I am accountable for its safekeeping, proper use, and return or clearance upon request.\",\"custodian_accountability_statement\":\"Custodian acknowledges the assignment and the employee\'s responsibility for the proper care and return of the asset.\"}', '2026-10-08 07:13:19', '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(6, 6, 'PAR-2026-000006', '{\"par_number\":\"PAR-2026-000006\",\"employee\":{\"id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"employee_id\":null,\"name\":\"Ronalyn S Paragas\",\"department\":\"Information  Technology\",\"role\":\"Requester\"},\"asset\":{\"id\":4,\"property_number\":\"BCP - IT - 2026-000145\",\"serial_number\":\"DELL7H4K92X1\",\"name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"acquisition_cost\":42500,\"qr_code_path\":\"assets\\/qr-4.png\",\"location\":\"IT Office - Room 204\",\"warranty_until\":\"2028-03-15\"},\"assignment\":{\"type\":\"permanent\",\"quantity\":1,\"assigned_at\":\"2026-10-08T00:00:00.000000Z\",\"due_date\":null,\"purpose\":\"For Room 210 replacement for broken pc\"},\"accountability_statement\":\"I, Ronalyn S Paragas, acknowledge receipt of Dell OptiPlex 7010 Desktop Computer with property number BCP - IT - 2026-000145 and serial number DELL7H4K92X1. I understand that I am accountable for its safekeeping, proper use, and return or clearance upon request.\",\"custodian_accountability_statement\":\"Custodian acknowledges the assignment and the employee\'s responsibility for the proper care and return of the asset.\"}', '2026-10-08 07:13:19', '2026-10-08 07:13:19', '2026-10-08 07:13:19');

-- --------------------------------------------------------

--
-- Table structure for table `activity_logs`
--

CREATE TABLE `activity_logs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `action` varchar(80) DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `activity_logs`
--

INSERT INTO `activity_logs` (`id`, `action`, `payload`, `status`, `created_at`, `updated_at`) VALUES
(10, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"first_name\":\"System\",\"last_name\":\"Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-09-30 02:11:59', '2026-09-30 02:11:59'),
(11, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Linux; Android 15; Pixel 9) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Mobile Safari\\/537.36\"}', 'active', '2026-09-30 02:13:18', '2026-09-30 02:13:18'),
(12, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-05 02:32:24', '2026-10-05 02:32:24'),
(13, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-05 05:21:23', '2026-10-05 05:21:23'),
(14, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"user_name\":\"Ronalyn A Quingquing\",\"user\":\"Ronalyn A Quingquing\",\"role\":\"PPMO Staff\",\"email\":\"quingquingronalyn717@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-05 05:40:09', '2026-10-05 05:40:09'),
(15, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-05 22:59:59', '2026-10-05 22:59:59'),
(16, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"user_name\":\"Ronalyn A Quingquing\",\"user\":\"Ronalyn A Quingquing\",\"role\":\"PPMO Staff\",\"email\":\"quingquingronalyn717@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-05 23:02:24', '2026-10-05 23:02:24'),
(17, 'supply_created', '{\"action\":\"supply_created\",\"supply_id\":1,\"sku\":\"SUP-2026-000001\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-05 23:05:22', '2026-10-05 23:05:22'),
(18, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":1,\"request_number\":\"REQ-2026-000001\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-05 23:07:27', '2026-10-05 23:07:27'),
(19, 'purchase_request_walk_in_approval_verified', '{\"action\":\"purchase_request_walk_in_approval_verified\",\"purchase_request_id\":1,\"request_number\":\"REQ-2026-000001\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"approval_status\":\"verified\",\"verified_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"}', 'active', '2026-10-05 23:08:08', '2026-10-05 23:08:08'),
(20, 'purchase_request_released', '{\"action\":\"purchase_request_released\",\"purchase_request_id\":1,\"request_number\":\"REQ-2026-000001\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-05 23:08:17', '2026-10-05 23:08:17'),
(21, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":2,\"request_number\":\"REQ-2026-000002\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-05 23:09:40', '2026-10-05 23:09:40'),
(22, 'purchase_request_walk_in_approval_verified', '{\"action\":\"purchase_request_walk_in_approval_verified\",\"purchase_request_id\":2,\"request_number\":\"REQ-2026-000002\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"approval_status\":\"verified\",\"verified_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"}', 'active', '2026-10-05 23:09:45', '2026-10-05 23:09:45'),
(23, 'purchase_request_released', '{\"action\":\"purchase_request_released\",\"purchase_request_id\":2,\"request_number\":\"REQ-2026-000002\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-05 23:09:57', '2026-10-05 23:09:57'),
(24, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-05 23:28:52', '2026-10-05 23:28:52'),
(25, 'low_stock_requisition_created', '{\"action\":\"low_stock_requisition_created\",\"supply_id\":1,\"purchase_request_id\":3,\"request_number\":\"PR-2026-LS-000003\"}', 'active', '2026-10-06 00:23:10', '2026-10-06 00:23:10'),
(26, 'supply_updated', '{\"action\":\"supply_updated\",\"supply_id\":1,\"sku\":\"SUP-2026-000001\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 00:23:10', '2026-10-06 00:23:10'),
(27, 'low_stock_requisition_cancelled', '{\"action\":\"low_stock_requisition_cancelled\",\"supply_id\":1,\"purchase_request_id\":3,\"request_number\":\"PR-2026-LS-000003\"}', 'active', '2026-10-06 00:24:02', '2026-10-06 00:24:02'),
(28, 'stock_movement_recorded', '{\"supply_id\":1,\"movement_id\":3,\"movement_type\":\"in\",\"quantity\":20,\"write_off_category\":null,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 00:24:02', '2026-10-06 00:24:02'),
(29, 'anomaly_analysis_run', '{\"action\":\"anomaly_analysis_run\",\"pairs_checked\":1,\"new_alerts\":0,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 00:25:01', '2026-10-06 00:25:01'),
(30, 'anomaly_analysis_run', '{\"action\":\"anomaly_analysis_run\",\"pairs_checked\":1,\"new_alerts\":0,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 00:25:05', '2026-10-06 00:25:05'),
(31, 'audit_scheduled', '{\"action\":\"audit_scheduled\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":1}', 'active', '2026-10-06 00:30:38', '2026-10-06 00:30:38'),
(32, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-06 02:07:28', '2026-10-06 02:07:28'),
(33, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-06 07:45:01', '2026-10-06 07:45:01'),
(34, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-06 23:02:18', '2026-10-06 23:02:18'),
(35, 'asset_archived', '{\"action\":\"asset_archived\",\"asset_id\":3,\"property_number\":\"TEST-LG-2026-003\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:04:58', '2026-10-06 23:04:58'),
(36, 'asset_archived', '{\"action\":\"asset_archived\",\"asset_id\":2,\"property_number\":\"TEST-LG-2026-002\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:05:00', '2026-10-06 23:05:00'),
(37, 'asset_archived', '{\"action\":\"asset_archived\",\"asset_id\":1,\"property_number\":\"TEST-LG-2026-001\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:05:04', '2026-10-06 23:05:04'),
(38, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"user_name\":\"Ronalyn A Quingquing\",\"user\":\"Ronalyn A Quingquing\",\"role\":\"PPMO Staff\",\"email\":\"quingquingronalyn717@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-06 23:05:21', '2026-10-06 23:05:21'),
(39, 'asset_registered', '{\"action\":\"asset_registered\",\"asset_id\":4,\"property_number\":\"BCP - IT - 2026-000145\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:17:19', '2026-10-06 23:17:19'),
(40, 'asset_updated', '{\"action\":\"asset_updated\",\"asset_id\":4,\"property_number\":\"BCP - IT - 2026-000145\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:19:02', '2026-10-06 23:19:02'),
(41, 'asset_updated', '{\"action\":\"asset_updated\",\"asset_id\":4,\"property_number\":\"BCP - IT - 2026-000145\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:19:09', '2026-10-06 23:19:09'),
(42, 'asset_registered', '{\"action\":\"asset_registered\",\"asset_id\":5,\"property_number\":\"PROP - 2026-0911\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:24:04', '2026-10-06 23:24:04'),
(43, 'audit_asset_counted', '{\"action\":\"audit_asset_counted\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:28:54', '2026-10-06 23:28:54'),
(44, 'audit_asset_counted', '{\"action\":\"audit_asset_counted\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:28:59', '2026-10-06 23:28:59'),
(45, 'audit_asset_counted', '{\"action\":\"audit_asset_counted\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:29:07', '2026-10-06 23:29:07'),
(46, 'audit_asset_counted', '{\"action\":\"audit_asset_counted\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-06 23:29:18', '2026-10-06 23:29:18'),
(47, 'audit_completed', '{\"action\":\"audit_completed\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":1}', 'active', '2026-10-06 23:29:41', '2026-10-06 23:29:41'),
(48, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"user_name\":\"Ronalyn S Paragas\",\"user\":\"Ronalyn S Paragas\",\"role\":\"Requester\",\"email\":\"quingquingronalyn504@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-07 02:07:08', '2026-10-07 02:07:08'),
(49, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-08 04:03:09', '2026-10-08 04:03:09'),
(50, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"user_name\":\"Ronalyn A Quingquing\",\"user\":\"Ronalyn A Quingquing\",\"role\":\"PPMO Staff\",\"email\":\"quingquingronalyn717@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-08 04:11:33', '2026-10-08 04:11:33'),
(51, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/154.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-08 04:42:26', '2026-10-08 04:42:26'),
(52, 'supply_created', '{\"action\":\"supply_created\",\"supply_id\":2,\"sku\":\"SUP-2026-000002\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 04:45:15', '2026-10-08 04:45:15'),
(53, 'anomaly_analysis_run', '{\"action\":\"anomaly_analysis_run\",\"pairs_checked\":1,\"new_alerts\":0,\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 04:50:07', '2026-10-08 04:50:07'),
(54, 'supply_updated', '{\"action\":\"supply_updated\",\"supply_id\":2,\"sku\":\"SUP-2026-000002\",\"name\":\"Hard Copy bond paper\",\"initial_quantity\":500,\"unit\":\"reams\",\"category\":\"Paper\",\"description\":\"Paper for printer\",\"department_id\":2,\"user\":\"quingquingronalyn717@gmail.com\",\"user_name\":\"Ronalyn A Quingquing\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 05:09:19', '2026-10-08 05:09:19'),
(55, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":4,\"request_number\":\"REQ-2026-000004\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 05:20:11', '2026-10-08 05:20:11'),
(56, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":5,\"request_number\":\"REQ-2026-000005\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 05:29:36', '2026-10-08 05:29:36'),
(57, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":6,\"request_number\":\"REQ-2026-000006\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:13:52', '2026-10-08 06:13:52'),
(58, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":7,\"request_number\":\"REQ-2026-000007\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:14:32', '2026-10-08 06:14:32'),
(59, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":8,\"request_number\":\"REQ-2026-000008\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:14:57', '2026-10-08 06:14:57'),
(60, 'purchase_request_walk_in_approval_verified', '{\"action\":\"purchase_request_walk_in_approval_verified\",\"purchase_request_id\":7,\"request_number\":\"REQ-2026-000007\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"approval_status\":\"verified\",\"verified_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"}', 'active', '2026-10-08 06:15:16', '2026-10-08 06:15:16'),
(61, 'purchase_request_walk_in_approval_verified', '{\"action\":\"purchase_request_walk_in_approval_verified\",\"purchase_request_id\":6,\"request_number\":\"REQ-2026-000006\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"approval_status\":\"verified\",\"verified_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"}', 'active', '2026-10-08 06:15:20', '2026-10-08 06:15:20'),
(62, 'purchase_request_walk_in_approval_verified', '{\"action\":\"purchase_request_walk_in_approval_verified\",\"purchase_request_id\":4,\"request_number\":\"REQ-2026-000004\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"approval_status\":\"verified\",\"verified_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"}', 'active', '2026-10-08 06:15:26', '2026-10-08 06:15:26'),
(63, 'purchase_request_released', '{\"action\":\"purchase_request_released\",\"purchase_request_id\":4,\"request_number\":\"REQ-2026-000004\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:15:33', '2026-10-08 06:15:33'),
(64, 'purchase_request_released', '{\"action\":\"purchase_request_released\",\"purchase_request_id\":6,\"request_number\":\"REQ-2026-000006\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:15:40', '2026-10-08 06:15:40'),
(65, 'purchase_request_released', '{\"action\":\"purchase_request_released\",\"purchase_request_id\":7,\"request_number\":\"REQ-2026-000007\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:15:47', '2026-10-08 06:15:47'),
(66, 'purchase_request_walk_in_approval_verified', '{\"action\":\"purchase_request_walk_in_approval_verified\",\"purchase_request_id\":8,\"request_number\":\"REQ-2026-000008\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"approval_status\":\"verified\",\"verified_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"}', 'active', '2026-10-08 06:15:57', '2026-10-08 06:15:57'),
(67, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":9,\"request_number\":\"REQ-2026-000009\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:31:24', '2026-10-08 06:31:24'),
(68, 'purchase_request_released', '{\"action\":\"purchase_request_released\",\"purchase_request_id\":8,\"request_number\":\"REQ-2026-000008\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:31:36', '2026-10-08 06:31:36'),
(69, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":10,\"request_number\":\"REQ-2026-000010\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:40:05', '2026-10-08 06:40:05'),
(70, 'anomaly_ai_explanation_requested', '{\"action\":\"anomaly_ai_explanation_requested\",\"anomaly_id\":\"2\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 06:41:01', '2026-10-08 06:41:01'),
(71, 'asset_assigned', '{\"action\":\"asset_assigned\",\"assignment_id\":1,\"asset_id\":4,\"assigned_to\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"quantity\":1,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(72, 'asset_assigned', '{\"action\":\"asset_assigned\",\"assignment_id\":2,\"asset_id\":4,\"assigned_to\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"quantity\":1,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(73, 'asset_assigned', '{\"action\":\"asset_assigned\",\"assignment_id\":3,\"asset_id\":4,\"assigned_to\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"quantity\":1,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(74, 'audit_scheduled', '{\"action\":\"audit_scheduled\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":4}', 'active', '2026-10-08 07:10:01', '2026-10-08 07:10:01'),
(75, 'untracked_transfer_anomaly_detected', '{\"anomaly_id\":3,\"asset_id\":4,\"found_department_id\":1}', 'active', '2026-10-08 07:10:50', '2026-10-08 07:10:50'),
(76, 'audit_scan_recorded', '{\"action\":\"audit_scan_recorded\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":4,\"asset_id\":4}', 'active', '2026-10-08 07:10:50', '2026-10-08 07:10:50'),
(77, 'asset_assigned', '{\"action\":\"asset_assigned\",\"assignment_id\":4,\"asset_id\":4,\"assigned_to\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"quantity\":1,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(78, 'asset_assigned', '{\"action\":\"asset_assigned\",\"assignment_id\":5,\"asset_id\":4,\"assigned_to\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"quantity\":1,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(79, 'asset_assigned', '{\"action\":\"asset_assigned\",\"assignment_id\":6,\"asset_id\":4,\"assigned_to\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"quantity\":1,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(80, 'audit_asset_counted', '{\"action\":\"audit_asset_counted\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 07:30:06', '2026-10-08 07:30:06'),
(81, 'audit_completed', '{\"action\":\"audit_completed\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":4}', 'active', '2026-10-08 07:32:06', '2026-10-08 07:32:06'),
(82, 'audit_scheduled', '{\"action\":\"audit_scheduled\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":5}', 'active', '2026-10-08 07:35:50', '2026-10-08 07:35:50'),
(83, 'audit_asset_counted', '{\"action\":\"audit_asset_counted\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 07:40:05', '2026-10-08 07:40:05'),
(84, 'audit_scan_recorded', '{\"action\":\"audit_scan_recorded\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":5,\"asset_id\":4}', 'active', '2026-10-08 07:45:15', '2026-10-08 07:45:15'),
(85, 'audit_scan_recorded', '{\"action\":\"audit_scan_recorded\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":5,\"asset_id\":4}', 'active', '2026-10-08 07:53:16', '2026-10-08 07:53:16'),
(86, 'transfer_department_approved', '{\"action\":\"transfer_department_approved\",\"transfer_id\":1,\"transfer_number\":\"TR-2026-000001\",\"asset_id\":4,\"previous_department_id\":1,\"new_department_id\":1,\"previous_custodian_id\":null,\"new_custodian_id\":null,\"old_quantity\":null,\"new_quantity\":10,\"reason\":\"Physical audit found asset in department 1.\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:09:14', '2026-10-08 08:09:14'),
(87, 'transfer_oic_approved', '{\"action\":\"transfer_oic_approved\",\"transfer_id\":1,\"transfer_number\":\"TR-2026-000001\",\"asset_id\":4,\"previous_department_id\":1,\"new_department_id\":1,\"previous_custodian_id\":null,\"new_custodian_id\":null,\"old_quantity\":null,\"new_quantity\":10,\"reason\":\"Physical audit found asset in department 1.\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:09:22', '2026-10-08 08:09:22'),
(88, 'audit_scheduled', '{\"action\":\"audit_scheduled\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":6}', 'active', '2026-10-08 08:20:44', '2026-10-08 08:20:44'),
(89, 'audit_scheduled', '{\"action\":\"audit_scheduled\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":7}', 'active', '2026-10-08 08:21:11', '2026-10-08 08:21:11'),
(90, 'audit_scan_recorded', '{\"action\":\"audit_scan_recorded\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":7,\"asset_id\":4}', 'active', '2026-10-08 08:21:26', '2026-10-08 08:21:26'),
(91, 'transfer_department_approved', '{\"action\":\"transfer_department_approved\",\"transfer_id\":2,\"transfer_number\":\"TR-2026-000002\",\"asset_id\":4,\"previous_department_id\":2,\"new_department_id\":1,\"previous_custodian_id\":null,\"new_custodian_id\":null,\"old_quantity\":null,\"new_quantity\":1,\"reason\":\"Physical audit found asset in department 1.\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:22:30', '2026-10-08 08:22:30'),
(92, 'transfer_oic_approved', '{\"action\":\"transfer_oic_approved\",\"transfer_id\":2,\"transfer_number\":\"TR-2026-000002\",\"asset_id\":4,\"previous_department_id\":2,\"new_department_id\":1,\"previous_custodian_id\":null,\"new_custodian_id\":null,\"old_quantity\":null,\"new_quantity\":1,\"reason\":\"Physical audit found asset in department 1.\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:30:20', '2026-10-08 08:30:20'),
(93, 'transfer_requested', '{\"action\":\"transfer_requested\",\"transfer_id\":3,\"transfer_number\":\"TR-2026-000003\",\"asset_id\":4,\"previous_department_id\":2,\"new_department_id\":\"1\",\"previous_custodian_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"new_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"old_quantity\":null,\"new_quantity\":1,\"reason\":\"Need\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:38:04', '2026-10-08 08:38:04'),
(94, 'transfer_department_approved', '{\"action\":\"transfer_department_approved\",\"transfer_id\":3,\"transfer_number\":\"TR-2026-000003\",\"asset_id\":4,\"previous_department_id\":2,\"new_department_id\":1,\"previous_custodian_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"new_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"old_quantity\":null,\"new_quantity\":1,\"reason\":\"Need\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:38:26', '2026-10-08 08:38:26'),
(95, 'transfer_oic_approved', '{\"action\":\"transfer_oic_approved\",\"transfer_id\":3,\"transfer_number\":\"TR-2026-000003\",\"asset_id\":4,\"previous_department_id\":2,\"new_department_id\":1,\"previous_custodian_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"new_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"old_quantity\":null,\"new_quantity\":1,\"reason\":\"Need\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:38:38', '2026-10-08 08:38:38'),
(96, 'transfer_completed', '{\"action\":\"transfer_completed\",\"transfer_id\":3,\"transfer_number\":\"TR-2026-000003\",\"asset_id\":4,\"previous_department_id\":2,\"new_department_id\":1,\"previous_custodian_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"new_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"old_quantity\":10,\"new_quantity\":1,\"reason\":\"Need\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:38:54', '2026-10-08 08:38:54'),
(97, 'transfer_rejected', '{\"action\":\"transfer_rejected\",\"transfer_id\":2,\"transfer_number\":\"TR-2026-000002\",\"asset_id\":4,\"previous_department_id\":2,\"new_department_id\":1,\"previous_custodian_id\":null,\"new_custodian_id\":null,\"old_quantity\":null,\"new_quantity\":1,\"reason\":\"Physical audit found asset in department 1.\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:44:29', '2026-10-08 08:44:29'),
(98, 'transfer_rejected', '{\"action\":\"transfer_rejected\",\"transfer_id\":1,\"transfer_number\":\"TR-2026-000001\",\"asset_id\":4,\"previous_department_id\":1,\"new_department_id\":1,\"previous_custodian_id\":null,\"new_custodian_id\":null,\"old_quantity\":null,\"new_quantity\":10,\"reason\":\"Physical audit found asset in department 1.\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:44:36', '2026-10-08 08:44:36'),
(99, 'transfer_requested', '{\"action\":\"transfer_requested\",\"transfer_id\":4,\"transfer_number\":\"TR-2026-000004\",\"asset_id\":4,\"previous_department_id\":1,\"new_department_id\":\"2\",\"previous_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"new_custodian_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"old_quantity\":null,\"new_quantity\":1,\"reason\":\"G\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:47:10', '2026-10-08 08:47:10'),
(100, 'transfer_department_approved', '{\"action\":\"transfer_department_approved\",\"transfer_id\":4,\"transfer_number\":\"TR-2026-000004\",\"asset_id\":4,\"previous_department_id\":1,\"new_department_id\":2,\"previous_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"new_custodian_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"old_quantity\":null,\"new_quantity\":1,\"reason\":\"G\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:47:27', '2026-10-08 08:47:27'),
(101, 'transfer_oic_approved', '{\"action\":\"transfer_oic_approved\",\"transfer_id\":4,\"transfer_number\":\"TR-2026-000004\",\"asset_id\":4,\"previous_department_id\":1,\"new_department_id\":2,\"previous_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"new_custodian_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"old_quantity\":null,\"new_quantity\":1,\"reason\":\"G\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:47:54', '2026-10-08 08:47:54'),
(102, 'transfer_completed', '{\"action\":\"transfer_completed\",\"transfer_id\":4,\"transfer_number\":\"TR-2026-000004\",\"asset_id\":4,\"previous_department_id\":1,\"new_department_id\":2,\"previous_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"new_custodian_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"old_quantity\":10,\"new_quantity\":1,\"reason\":\"G\",\"user\":\"quingquingronalyn717@gmail.com\",\"role\":\"PPMO Staff\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-08 08:48:13', '2026-10-08 08:48:13'),
(103, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 00:04:57', '2026-10-09 00:04:57'),
(104, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"user_name\":\"Ronalyn A Quingquing\",\"user\":\"Ronalyn A Quingquing\",\"role\":\"PPMO Staff\",\"email\":\"quingquingronalyn717@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 00:06:41', '2026-10-09 00:06:41'),
(105, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 04:43:49', '2026-10-09 04:43:49'),
(106, 'anomaly_ai_explanation_requested', '{\"action\":\"anomaly_ai_explanation_requested\",\"anomaly_id\":\"2\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 04:46:44', '2026-10-09 04:46:44'),
(107, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 05:50:22', '2026-10-09 05:50:22'),
(108, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 06:04:05', '2026-10-09 06:04:05'),
(109, 'asset_registered', '{\"action\":\"asset_registered\",\"asset_id\":6,\"property_number\":\"PROP-2026-0914\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 06:07:02', '2026-10-09 06:07:02'),
(110, 'asset_registered', '{\"action\":\"asset_registered\",\"asset_id\":7,\"property_number\":\"PROP-2026-0915\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 06:07:18', '2026-10-09 06:07:18'),
(111, 'asset_registered', '{\"action\":\"asset_registered\",\"asset_id\":8,\"property_number\":\"PROP-2026-0916\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 06:07:34', '2026-10-09 06:07:34'),
(112, 'asset_registered', '{\"action\":\"asset_registered\",\"asset_id\":9,\"property_number\":\"BCP-IT-2026-000143\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 06:07:59', '2026-10-09 06:07:59'),
(113, 'asset_registered', '{\"action\":\"asset_registered\",\"asset_id\":10,\"property_number\":\"BCP-IT-2026-000147\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 06:10:58', '2026-10-09 06:10:58'),
(114, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 06:21:45', '2026-10-09 06:21:45'),
(115, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Code\\/1.141.0 Chrome\\/150.0.7871.250 Electron\\/43.7.7 Safari\\/537.36\"}', 'active', '2026-10-09 06:29:13', '2026-10-09 06:29:13'),
(116, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"user_name\":\"Ronalyn A Quingquing\",\"user\":\"Ronalyn A Quingquing\",\"role\":\"PPMO Staff\",\"email\":\"quingquingronalyn717@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 06:37:03', '2026-10-09 06:37:03'),
(117, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 06:43:32', '2026-10-09 06:43:32'),
(118, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 07:13:34', '2026-10-09 07:13:34'),
(119, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"user_name\":\"Ronalyn A Quingquing\",\"user\":\"Ronalyn A Quingquing\",\"role\":\"PPMO Staff\",\"email\":\"quingquingronalyn717@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 07:15:05', '2026-10-09 07:15:05'),
(120, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 07:22:14', '2026-10-09 07:22:14'),
(121, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"user_name\":\"Ronalyn A Quingquing\",\"user\":\"Ronalyn A Quingquing\",\"role\":\"PPMO Staff\",\"email\":\"quingquingronalyn717@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 07:23:06', '2026-10-09 07:23:06'),
(122, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 07:27:29', '2026-10-09 07:27:29'),
(123, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 07:49:01', '2026-10-09 07:49:01'),
(124, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 07:55:20', '2026-10-09 07:55:20'),
(125, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"user_name\":\"Ronalyn A Quingquing\",\"user\":\"Ronalyn A Quingquing\",\"role\":\"PPMO Staff\",\"email\":\"quingquingronalyn717@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 08:02:01', '2026-10-09 08:02:01'),
(126, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":11,\"request_number\":\"REQ-2026-000011\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 08:02:54', '2026-10-09 08:02:54'),
(127, 'purchase_request_walk_in_approval_verified', '{\"action\":\"purchase_request_walk_in_approval_verified\",\"purchase_request_id\":11,\"request_number\":\"REQ-2026-000011\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"approval_status\":\"verified\",\"verified_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"}', 'active', '2026-10-09 08:03:12', '2026-10-09 08:03:12'),
(128, 'low_stock_requisition_created', '{\"action\":\"low_stock_requisition_created\",\"supply_id\":1,\"purchase_request_id\":12,\"request_number\":\"PR-2026-LS-000012\"}', 'active', '2026-10-09 08:03:18', '2026-10-09 08:03:18'),
(129, 'purchase_request_released', '{\"action\":\"purchase_request_released\",\"purchase_request_id\":11,\"request_number\":\"REQ-2026-000011\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 08:03:19', '2026-10-09 08:03:19'),
(130, 'purchase_request_walk_in_created', '{\"action\":\"purchase_request_walk_in_created\",\"purchase_request_id\":13,\"request_number\":\"REQ-2026-000013\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 08:05:08', '2026-10-09 08:05:08'),
(131, 'purchase_request_walk_in_approval_verified', '{\"action\":\"purchase_request_walk_in_approval_verified\",\"purchase_request_id\":13,\"request_number\":\"REQ-2026-000013\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\",\"approval_status\":\"verified\",\"verified_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"}', 'active', '2026-10-09 08:05:25', '2026-10-09 08:05:25'),
(132, 'anomaly_resolved', '{\"action\":\"anomaly_resolved\",\"anomaly_id\":\"4\",\"correction_applied\":false,\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 08:05:42', '2026-10-09 08:05:42'),
(133, 'purchase_request_released', '{\"action\":\"purchase_request_released\",\"purchase_request_id\":13,\"request_number\":\"REQ-2026-000013\",\"user\":\"quingquingronalyn717@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 08:05:57', '2026-10-09 08:05:57'),
(134, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 08:12:20', '2026-10-09 08:12:20'),
(135, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 08:19:09', '2026-10-09 08:19:09'),
(136, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 08:28:45', '2026-10-09 08:28:45'),
(137, 'audit_scan_recorded', '{\"action\":\"audit_scan_recorded\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\",\"audit_id\":7,\"asset_id\":4}', 'active', '2026-10-09 08:30:39', '2026-10-09 08:30:39'),
(138, 'audit_asset_counted', '{\"action\":\"audit_asset_counted\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 08:31:13', '2026-10-09 08:31:13'),
(139, 'audit_asset_counted', '{\"action\":\"audit_asset_counted\",\"user\":\"jimuelparagas@gmail.com\",\"ip\":\"127.0.0.1\"}', 'active', '2026-10-09 08:31:26', '2026-10-09 08:31:26'),
(140, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 08:53:05', '2026-10-09 08:53:05'),
(141, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 09:24:53', '2026-10-09 09:24:53'),
(142, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 09:27:56', '2026-10-09 09:27:56'),
(143, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/155.0.0.0 Safari\\/537.36\"}', 'active', '2026-10-09 10:08:59', '2026-10-09 10:08:59'),
(144, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/157.0.0.0 Safari\\/537.36\"}', 'active', '2026-11-12 00:49:42', '2026-11-12 00:49:42'),
(145, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/157.0.0.0 Safari\\/537.36\"}', 'active', '2026-11-12 01:03:57', '2026-11-12 01:03:57'),
(146, 'user_logged_in', '{\"action\":\"user_logged_in\",\"user_id\":\"502b863a-bcb7-11f1-a6cd-00e0202394ea\",\"user_name\":\"System Administrator\",\"user\":\"System Administrator\",\"role\":\"System Administrator\",\"email\":\"jimuelparagas@gmail.com\",\"username\":null,\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/158.0.0.0 Safari\\/537.36\"}', 'active', '2026-11-29 19:03:18', '2026-11-29 19:03:18');

-- --------------------------------------------------------

--
-- Table structure for table `anomaly_alerts`
--

CREATE TABLE `anomaly_alerts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `source_type` varchar(40) DEFAULT NULL,
  `source_id` varchar(255) DEFAULT NULL,
  `requester_id` char(36) DEFAULT NULL,
  `supply_id` bigint(20) UNSIGNED DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `current_quantity` int(11) DEFAULT NULL,
  `historical_average` decimal(10,2) DEFAULT NULL,
  `historical_quantities` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`historical_quantities`)),
  `historical_stddev` decimal(10,4) DEFAULT NULL,
  `z_score` decimal(10,4) DEFAULT NULL,
  `historical_sample_size` int(11) DEFAULT NULL,
  `similar_recent_spikes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`similar_recent_spikes`)),
  `current_stock` int(11) DEFAULT NULL,
  `minimum_stock` int(11) DEFAULT NULL,
  `request_count` int(11) DEFAULT NULL,
  `request_frequency_context` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`request_frequency_context`)),
  `risk_score` decimal(5,2) DEFAULT NULL,
  `priority` varchar(30) DEFAULT NULL,
  `reason` text DEFAULT NULL,
  `recommended_action` text DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `found_department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `analysis_context` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`analysis_context`)),
  `ai_explanation` text DEFAULT NULL,
  `ai_explanation_status` varchar(30) DEFAULT NULL,
  `ai_explanation_error` varchar(500) DEFAULT NULL,
  `ai_explanation_generated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `anomaly_alerts`
--

INSERT INTO `anomaly_alerts` (`id`, `source_type`, `source_id`, `requester_id`, `supply_id`, `department_id`, `current_quantity`, `historical_average`, `historical_quantities`, `historical_stddev`, `z_score`, `historical_sample_size`, `similar_recent_spikes`, `current_stock`, `minimum_stock`, `request_count`, `request_frequency_context`, `risk_score`, `priority`, `reason`, `recommended_action`, `payload`, `status`, `created_at`, `updated_at`, `found_department_id`, `analysis_context`, `ai_explanation`, `ai_explanation_status`, `ai_explanation_error`, `ai_explanation_generated_at`) VALUES
(1, 'low_stock', '1', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 8.50, 'high', 'Ballpen is below minimum stock (485/500)', 'Stock level is back above the configured minimum.', NULL, 'resolved', '2026-10-06 00:23:10', '2026-10-06 00:24:02', NULL, NULL, NULL, NULL, NULL, NULL),
(2, 'quantity_anomaly', '2', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 6.00, 'medium', 'Department 2 requested 20 units (z-score: 37.48, average: 2.33)', 'Review if this is an unusual request pattern', NULL, 'open', '2026-10-08 06:31:35', '2026-10-09 04:46:44', NULL, '{\"department_id\":2,\"department_name\":\"Information  Technology\",\"supply_id\":2,\"supply_name\":\"Hard Copy bond paper\",\"current_quantity\":20,\"historical_average\":2.33,\"historical_stddev\":0.47,\"historical_quantities\":[2,2,3],\"z_score\":37.48,\"historical_sample_size\":3,\"similar_recent_spikes\":0,\"threshold\":2}', 'The IT department’s request for 20 units of hard‑copy bond paper is far above the usual average of about 2.3 units (a difference of roughly 17.7 units, with a z‑score of 37.5). Because there have been no similar recent spikes, this unusually large request could indicate an atypical usage pattern or a one‑off need. It is advisable for the OIC to review and verify the justification for this request.', 'generated', NULL, '2026-10-09 04:46:44'),
(3, 'untracked_transfer', '4', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 7.50, 'medium', 'Asset #4 found in department 1 but recorded in department 2', 'Review asset location and update department record if transfer is authorized', NULL, 'open', '2026-10-08 07:10:50', '2026-10-08 07:10:50', 1, NULL, NULL, NULL, NULL, NULL),
(4, 'low_stock', '1', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 8.50, 'high', 'Ballpen is below minimum stock (495/500)', 'Reorder supply immediately', NULL, 'resolved', '2026-10-09 08:03:18', '2026-10-09 08:05:42', NULL, NULL, NULL, NULL, NULL, NULL),
(5, 'low_stock', '1', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 8.50, 'high', 'Ballpen is below minimum stock (485/500)', 'Reorder supply immediately', NULL, 'open', '2026-10-09 08:05:57', '2026-10-09 08:05:57', NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `assets`
--

CREATE TABLE `assets` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` varchar(40) NOT NULL,
  `property_number` varchar(80) NOT NULL,
  `serial_number` varchar(120) DEFAULT NULL,
  `name` varchar(180) NOT NULL,
  `brand` varchar(120) DEFAULT NULL,
  `model` varchar(120) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `category_id` bigint(20) UNSIGNED DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `custodian_id` char(36) DEFAULT NULL,
  `current_holder_id` char(36) DEFAULT NULL,
  `last_assigned_at` timestamp NULL DEFAULT NULL,
  `last_transfer_at` timestamp NULL DEFAULT NULL,
  `location` varchar(180) DEFAULT NULL,
  `condition` varchar(40) NOT NULL DEFAULT 'good',
  `status` varchar(40) NOT NULL DEFAULT 'available',
  `purchase_date` date DEFAULT NULL,
  `purchase_cost` decimal(14,2) DEFAULT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `available_quantity` int(11) DEFAULT NULL,
  `supplier_id` bigint(20) UNSIGNED DEFAULT NULL,
  `purchase_request_id` bigint(20) UNSIGNED DEFAULT NULL,
  `warranty_until` date DEFAULT NULL,
  `depreciation_rate` decimal(5,2) NOT NULL DEFAULT 0.00,
  `qr_code_path` text DEFAULT NULL,
  `image_path` text DEFAULT NULL,
  `remarks` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `assets`
--

INSERT INTO `assets` (`id`, `asset_id`, `property_number`, `serial_number`, `name`, `brand`, `model`, `description`, `category_id`, `department_id`, `custodian_id`, `current_holder_id`, `last_assigned_at`, `last_transfer_at`, `location`, `condition`, `status`, `purchase_date`, `purchase_cost`, `quantity`, `available_quantity`, `supplier_id`, `purchase_request_id`, `warranty_until`, `depreciation_rate`, `qr_code_path`, `image_path`, `remarks`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'TEST-LG-2026-001', 'TEST-LG-2026-001', NULL, 'TEST DATA - Laptop', 'DemoTech', 'LT-14', 'Synthetic PCMS test inventory. Not a real institutional asset.', NULL, 1, NULL, NULL, NULL, NULL, 'Logistics - Test Inventory', 'good', 'available', NULL, NULL, 1, 1, NULL, NULL, NULL, 0.00, 'assets/qr-1.png', NULL, 'TEST DATA only; created for physical audit workflow testing on 2026-10-06.', '2026-10-06 02:22:57', '2026-10-06 23:05:04', '2026-10-06 23:05:04'),
(2, 'TEST-LG-2026-002', 'TEST-LG-2026-002', NULL, 'TEST DATA - Barcode Scanner', 'DemoTech', 'SCAN-200', 'Synthetic PCMS test inventory. Not a real institutional asset.', NULL, 1, NULL, NULL, NULL, NULL, 'Logistics - Test Inventory', 'good', 'available', NULL, NULL, 1, 1, NULL, NULL, NULL, 0.00, 'assets/qr-2.png', NULL, 'TEST DATA only; created for physical audit workflow testing on 2026-10-06.', '2026-10-06 02:23:08', '2026-10-06 23:05:00', '2026-10-06 23:05:00'),
(3, 'TEST-LG-2026-003', 'TEST-LG-2026-003', NULL, 'TEST DATA - Label Printer', 'DemoTech', 'PR-100', 'Synthetic PCMS test inventory. Not a real institutional asset.', NULL, 1, NULL, NULL, NULL, NULL, 'Logistics - Test Inventory', 'good', 'available', NULL, NULL, 1, 1, NULL, NULL, NULL, 0.00, 'assets/qr-3.png', NULL, 'TEST DATA only; created for physical audit workflow testing on 2026-10-06.', '2026-10-06 02:23:09', '2026-10-06 23:04:58', '2026-10-06 23:04:58'),
(4, 'BCP-PPMO-2026-000004', 'BCP - IT - 2026-000145', 'DELL7H4K92X1', 'Dell OptiPlex 7010 Desktop Computer', 'Dell', 'OptiPlex 7010 MT', 'Desktop computer assigned to the Information Technology', NULL, 1, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'ab24f4b6-baf7-420c-ac56-136608a8483b', '2026-10-07 16:00:00', NULL, 'Main', 'good', 'available', '2025-03-15', 42500.00, 10, 4, NULL, NULL, '2028-03-15', 0.00, 'assets/qr-4.png', NULL, NULL, '2026-10-06 23:17:16', '2026-10-08 08:38:54', NULL),
(5, 'BCP-PPMO-2026-000005', 'PROP - 2026-0911', 'EP - CH - 2026-011', 'Ergonomic Executive Chair', 'ErgoPro', 'Comfort - X', 'Mesh backrest , adjustable lumbar support , 3D armrests', NULL, 1, NULL, NULL, NULL, NULL, 'Building A , Room 302', 'good', 'available', '2026-10-07', 12500.00, 5, 5, NULL, NULL, '2026-10-29', 0.00, 'assets/qr-5.png', NULL, NULL, '2026-10-06 23:24:02', '2026-10-06 23:24:02', NULL),
(6, 'BCP-PPMO-2026-000006', 'PROP-2026-0914', 'HP-PR-2026-033', 'Hub', 'HP', 'LaserJet Pro M404dn', 'Monochrome printing , automatic duplex , network-ready', NULL, 2, NULL, NULL, NULL, NULL, 'Administration Building , Room 105', 'good', 'available', '2026-10-09', 15900.00, 1, 1, NULL, NULL, NULL, 0.00, 'assets/qr-6.png', NULL, NULL, '2026-10-09 06:07:00', '2026-10-09 06:07:02', NULL),
(7, 'BCP-PPMO-2026-000007', 'PROP-2026-0915', 'SS-FC-2026-018', 'Steel Filing Cabinet', 'SteelSafe', 'FC-4D', 'Four-drawer cabinet with central locking mechanism', NULL, 2, NULL, NULL, NULL, NULL, 'Student Services Building', 'good', 'available', '2026-10-09', 8750.00, 2, 2, NULL, NULL, NULL, 0.00, 'assets/qr-7.png', NULL, NULL, '2026-10-09 06:07:16', '2026-10-09 06:07:17', NULL),
(8, 'BCP-PPMO-2026-000008', 'PROP-2026-0916', 'LG-AC-2026-027', 'Split - Type Air Conditioner', 'LG', 'DualCool 1.5HP', 'Inverter technology , energy-saving , remote-controlled', NULL, 2, NULL, NULL, NULL, NULL, 'Building B , Room 204', 'good', 'available', '2026-10-09', 32500.00, 1, 1, NULL, NULL, NULL, 0.00, 'assets/qr-8.png', NULL, NULL, '2026-10-09 06:07:33', '2026-10-09 06:07:34', NULL),
(9, 'BCP-PPMO-2026-000009', 'BCP-IT-2026-000143', 'DELL7H4K92X1', 'Dell OptiPlex 7010 Desktop Computer', 'Dell', 'OptiPlex 7010 MT', 'Desktop computer assigned to the Information Technology', NULL, 2, NULL, NULL, NULL, NULL, 'IT Office - Room 204', 'good', 'available', '2025-03-15', 42500.00, 5, 5, NULL, NULL, '2028-03-15', 0.00, 'assets/qr-9.png', NULL, NULL, '2026-10-09 06:07:58', '2026-10-09 06:07:58', NULL),
(10, 'BCP-PPMO-2026-000010', 'BCP-IT-2026-000147', 'DELL7H4K92X1', 'Dell OptiPlex 7010 Desktop Computer', 'Dell', 'OptiPlex 7010 MT', 'Desktop computer assigned to the Information Technology', NULL, 2, NULL, NULL, NULL, NULL, 'IT Office - Room 204', 'good', 'available', '2025-03-15', 42500.00, 7, 7, NULL, NULL, '2028-03-15', 0.00, 'assets/qr-10.png', NULL, NULL, '2026-10-09 06:10:55', '2026-10-09 10:15:37', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `asset_assignments`
--

CREATE TABLE `asset_assignments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED DEFAULT NULL,
  `asset_unit_id` bigint(20) UNSIGNED DEFAULT NULL,
  `purchase_request_id` bigint(20) UNSIGNED DEFAULT NULL,
  `assigned_to` char(36) DEFAULT NULL,
  `assigned_by` char(36) DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `assignment_type` varchar(30) NOT NULL DEFAULT 'permanent',
  `quantity` int(11) NOT NULL DEFAULT 1,
  `purpose` text DEFAULT NULL,
  `condition_before` varchar(40) DEFAULT NULL,
  `condition_after` varchar(40) DEFAULT NULL,
  `photo_path` varchar(255) DEFAULT NULL,
  `assigned_at` timestamp NULL DEFAULT NULL,
  `due_date` date DEFAULT NULL,
  `returned_at` timestamp NULL DEFAULT NULL,
  `accepted_at` timestamp NULL DEFAULT NULL,
  `employee_signature` text DEFAULT NULL,
  `custodian_signature` text DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `approval_status` varchar(40) NOT NULL DEFAULT 'not_required',
  `rejection_reason` text DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `return_notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `asset_assignments`
--

INSERT INTO `asset_assignments` (`id`, `asset_id`, `asset_unit_id`, `purchase_request_id`, `assigned_to`, `assigned_by`, `department_id`, `assignment_type`, `quantity`, `purpose`, `condition_before`, `condition_after`, `photo_path`, `assigned_at`, `due_date`, `returned_at`, `accepted_at`, `employee_signature`, `custodian_signature`, `payload`, `status`, `approval_status`, `rejection_reason`, `notes`, `return_notes`, `created_at`, `updated_at`) VALUES
(1, 4, 4, 10, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 1, 'permanent', 1, 'Need', 'good', NULL, 'assignment-photos/c1zLPWqOL0iQEEV47bEVbLl7zQ6wGNmu3n7WBVw1.jpg', '2026-10-07 16:00:00', NULL, NULL, '2026-10-08 07:05:02', NULL, NULL, NULL, 'active', 'not_required', NULL, NULL, NULL, '2026-10-08 07:05:02', '2026-10-08 08:38:54'),
(2, 4, 5, 10, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 2, 'permanent', 1, 'Need', 'good', NULL, 'assignment-photos/c1zLPWqOL0iQEEV47bEVbLl7zQ6wGNmu3n7WBVw1.jpg', '2026-10-07 16:00:00', NULL, NULL, '2026-10-08 07:05:02', NULL, NULL, NULL, 'active', 'not_required', NULL, NULL, NULL, '2026-10-08 07:05:02', '2026-10-08 08:48:13'),
(3, 4, 6, 10, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 1, 'permanent', 1, 'Need', 'good', NULL, 'assignment-photos/c1zLPWqOL0iQEEV47bEVbLl7zQ6wGNmu3n7WBVw1.jpg', '2026-10-07 16:00:00', NULL, NULL, '2026-10-08 07:05:02', NULL, NULL, NULL, 'active', 'not_required', NULL, NULL, NULL, '2026-10-08 07:05:02', '2026-10-08 08:38:54'),
(4, 4, 7, 5, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 1, 'permanent', 1, 'For Room 210 replacement for broken pc', 'good', NULL, NULL, '2026-10-07 16:00:00', NULL, NULL, '2026-10-08 07:13:19', NULL, NULL, NULL, 'active', 'not_required', NULL, 'G', NULL, '2026-10-08 07:13:19', '2026-10-08 08:38:54'),
(5, 4, 8, 5, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 1, 'permanent', 1, 'For Room 210 replacement for broken pc', 'good', NULL, NULL, '2026-10-07 16:00:00', NULL, NULL, '2026-10-08 07:13:19', NULL, NULL, NULL, 'active', 'not_required', NULL, 'G', NULL, '2026-10-08 07:13:19', '2026-10-08 08:38:54'),
(6, 4, 14, 5, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 1, 'permanent', 1, 'For Room 210 replacement for broken pc', 'good', NULL, NULL, '2026-10-07 16:00:00', NULL, NULL, '2026-10-08 07:13:19', NULL, NULL, NULL, 'active', 'not_required', NULL, 'G', NULL, '2026-10-08 07:13:19', '2026-10-08 08:38:54');

-- --------------------------------------------------------

--
-- Table structure for table `asset_categories`
--

CREATE TABLE `asset_categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(32) NOT NULL,
  `name` varchar(160) NOT NULL,
  `depreciation_rate` decimal(5,2) NOT NULL DEFAULT 0.00,
  `useful_life_years` int(11) NOT NULL DEFAULT 5,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `asset_transfers`
--

CREATE TABLE `asset_transfers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `transfer_number` varchar(40) DEFAULT NULL,
  `asset_id` bigint(20) UNSIGNED DEFAULT NULL,
  `asset_unit_id` bigint(20) UNSIGNED DEFAULT NULL,
  `from_department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `to_department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `to_custodian_id` char(36) DEFAULT NULL,
  `from_custodian_id` char(36) DEFAULT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `transfer_type` varchar(30) NOT NULL DEFAULT 'permanent',
  `expected_return_date` date DEFAULT NULL,
  `transfer_date` timestamp NULL DEFAULT NULL,
  `actual_quantity` int(11) DEFAULT NULL,
  `condition_before` varchar(40) DEFAULT NULL,
  `condition_after` varchar(40) DEFAULT NULL,
  `photo_before_path` varchar(255) DEFAULT NULL,
  `photo_after_path` varchar(255) DEFAULT NULL,
  `receiving_signature` text DEFAULT NULL,
  `releasing_signature` text DEFAULT NULL,
  `requested_by` char(36) DEFAULT NULL,
  `approved_by` char(36) DEFAULT NULL,
  `department_approved_by` char(36) DEFAULT NULL,
  `executed_by` char(36) DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `rejection_reason` text DEFAULT NULL,
  `reason` text DEFAULT NULL,
  `approval_notes` text DEFAULT NULL,
  `revision_notes` text DEFAULT NULL,
  `hold_reason` text DEFAULT NULL,
  `remarks` text DEFAULT NULL,
  `risk_score` decimal(5,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `asset_transfers`
--

INSERT INTO `asset_transfers` (`id`, `transfer_number`, `asset_id`, `asset_unit_id`, `from_department_id`, `to_department_id`, `to_custodian_id`, `from_custodian_id`, `quantity`, `transfer_type`, `expected_return_date`, `transfer_date`, `actual_quantity`, `condition_before`, `condition_after`, `photo_before_path`, `photo_after_path`, `receiving_signature`, `releasing_signature`, `requested_by`, `approved_by`, `department_approved_by`, `executed_by`, `payload`, `status`, `rejection_reason`, `reason`, `approval_notes`, `revision_notes`, `hold_reason`, `remarks`, `risk_score`, `created_at`, `updated_at`) VALUES
(1, 'TR-2026-000001', 4, NULL, 1, 1, NULL, NULL, 10, 'permanent', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 'rejected', 'g', 'Physical audit found asset in department 1.', NULL, NULL, NULL, NULL, 0.00, '2026-10-08 07:10:50', '2026-10-08 08:44:36'),
(2, 'TR-2026-000002', 4, 4, 2, 1, NULL, NULL, 1, 'permanent', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 'rejected', 'g', 'Physical audit found asset in department 1.', 'Good to go', NULL, NULL, NULL, 0.00, '2026-10-08 08:21:26', '2026-10-08 08:44:29'),
(3, 'TR-2026-000003', 4, 5, 2, 1, 'ab24f4b6-baf7-420c-ac56-136608a8483b', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 1, 'permanent', NULL, '2026-10-07 16:00:00', 1, 'good', 'good', 'transfer-photos/UOh9Gmz6ZNisEEA2zSC2q3UBeXkuu8EMSAFQfGuE.jpg', 'transfer-photos/rDHp2g5kT9DFaRIYJyJIMYCxNPYqnaxlcRMHiXtz.jpg', NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'transfer_completed', NULL, 'Need', 'G', NULL, NULL, 'G', 0.00, '2026-10-08 08:38:04', '2026-10-08 08:38:54'),
(4, 'TR-2026-000004', 4, 5, 1, 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'ab24f4b6-baf7-420c-ac56-136608a8483b', 1, 'permanent', NULL, '2026-10-07 16:00:00', 1, 'good', 'good', 'transfer-photos/PBsXKzMKvr9uaCudI7Iak3V2cAd1snBZGwBtO61m.jpg', 'transfer-photos/ct4nYzCWUOaLc1Eqfs8pEmOXpRDOnr0rIEgf0V7n.jpg', NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'transfer_completed', NULL, 'G', 'Need', NULL, NULL, 'G', 25.00, '2026-10-08 08:47:10', '2026-10-08 08:48:13');

-- --------------------------------------------------------

--
-- Table structure for table `asset_units`
--

CREATE TABLE `asset_units` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED NOT NULL,
  `unit_code` varchar(255) DEFAULT NULL,
  `qr_code_path` varchar(255) DEFAULT NULL,
  `serial_number` varchar(255) DEFAULT NULL,
  `status` varchar(40) NOT NULL DEFAULT 'available',
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `custodian_id` char(36) DEFAULT NULL,
  `condition` varchar(40) DEFAULT 'good',
  `location` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `asset_units`
--

INSERT INTO `asset_units` (`id`, `asset_id`, `unit_code`, `qr_code_path`, `serial_number`, `status`, `department_id`, `custodian_id`, `condition`, `location`, `created_at`, `updated_at`) VALUES
(1, 1, 'TEST-LG-2026-001-001', 'asset-units/qr-1.png', NULL, 'available', 1, NULL, 'good', 'Logistics - Test Inventory', '2026-10-06 02:23:08', '2026-10-06 02:23:08'),
(2, 2, 'TEST-LG-2026-002-001', 'asset-units/qr-2.png', NULL, 'available', 1, NULL, 'good', 'Logistics - Test Inventory', '2026-10-06 02:23:08', '2026-10-06 02:23:09'),
(3, 3, 'TEST-LG-2026-003-001', 'asset-units/qr-3.png', NULL, 'available', 1, NULL, 'good', 'Logistics - Test Inventory', '2026-10-06 02:23:09', '2026-10-06 02:23:09'),
(4, 4, 'BCP-PPMO-2026-000004-001', 'asset-units/qr-4.png', NULL, 'assigned', 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'good', 'IT Office - Room 204', '2026-10-06 23:17:16', '2026-10-08 07:05:02'),
(5, 4, 'BCP-PPMO-2026-000004-002', 'asset-units/qr-5.png', NULL, 'assigned', 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'good', 'MV', '2026-10-06 23:17:17', '2026-10-08 08:48:13'),
(6, 4, 'BCP-PPMO-2026-000004-003', 'asset-units/qr-6.png', NULL, 'assigned', 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'good', 'IT Office - Room 204', '2026-10-06 23:17:17', '2026-10-08 07:05:02'),
(7, 4, 'BCP-PPMO-2026-000004-004', 'asset-units/qr-7.png', NULL, 'assigned', 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'good', 'IT Office - Room 204', '2026-10-06 23:17:17', '2026-10-08 07:13:19'),
(8, 4, 'BCP-PPMO-2026-000004-005', 'asset-units/qr-8.png', NULL, 'assigned', 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'good', 'IT Office - Room 204', '2026-10-06 23:17:17', '2026-10-08 07:13:19'),
(9, 4, 'BCP-PPMO-2026-000004-006', 'asset-units/qr-9.png', NULL, 'removed', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-06 23:17:18', '2026-10-06 23:19:01'),
(10, 4, 'BCP-PPMO-2026-000004-007', 'asset-units/qr-10.png', NULL, 'removed', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-06 23:17:18', '2026-10-06 23:19:01'),
(11, 4, 'BCP-PPMO-2026-000004-008', 'asset-units/qr-11.png', NULL, 'removed', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-06 23:17:18', '2026-10-06 23:19:01'),
(12, 4, 'BCP-PPMO-2026-000004-009', 'asset-units/qr-12.png', NULL, 'removed', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-06 23:17:19', '2026-10-06 23:19:01'),
(13, 4, 'BCP-PPMO-2026-000004-010', 'asset-units/qr-13.png', NULL, 'removed', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-06 23:17:19', '2026-10-06 23:19:01'),
(14, 4, 'BCP-PPMO-2026-000004-011', 'asset-units/qr-14.png', NULL, 'assigned', 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'good', 'IT Office - Room 204', '2026-10-06 23:19:06', '2026-10-08 07:13:19'),
(15, 4, 'BCP-PPMO-2026-000004-012', 'asset-units/qr-15.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-06 23:19:07', '2026-10-06 23:19:07'),
(16, 4, 'BCP-PPMO-2026-000004-013', 'asset-units/qr-16.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-06 23:19:07', '2026-10-06 23:19:08'),
(17, 4, 'BCP-PPMO-2026-000004-014', 'asset-units/qr-17.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-06 23:19:08', '2026-10-06 23:19:08'),
(18, 4, 'BCP-PPMO-2026-000004-015', 'asset-units/qr-18.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-06 23:19:08', '2026-10-06 23:19:08'),
(19, 5, 'BCP-PPMO-2026-000005-001', 'asset-units/qr-19.png', NULL, 'available', NULL, NULL, 'good', 'Building A , Room 302', '2026-10-06 23:24:02', '2026-10-06 23:24:03'),
(20, 5, 'BCP-PPMO-2026-000005-002', 'asset-units/qr-20.png', NULL, 'available', NULL, NULL, 'good', 'Building A , Room 302', '2026-10-06 23:24:03', '2026-10-06 23:24:03'),
(21, 5, 'BCP-PPMO-2026-000005-003', 'asset-units/qr-21.png', NULL, 'available', NULL, NULL, 'good', 'Building A , Room 302', '2026-10-06 23:24:03', '2026-10-06 23:24:03'),
(22, 5, 'BCP-PPMO-2026-000005-004', 'asset-units/qr-22.png', NULL, 'available', NULL, NULL, 'good', 'Building A , Room 302', '2026-10-06 23:24:03', '2026-10-06 23:24:03'),
(23, 5, 'BCP-PPMO-2026-000005-005', 'asset-units/qr-23.png', NULL, 'available', NULL, NULL, 'good', 'Building A , Room 302', '2026-10-06 23:24:03', '2026-10-06 23:24:04'),
(24, 6, 'BCP-PPMO-2026-000006-001', 'asset-units/qr-24.png', 'HP-PR-2026-033', 'available', NULL, NULL, 'good', 'Administration Building , Room 105', '2026-10-09 06:07:02', '2026-10-09 06:07:02'),
(25, 7, 'BCP-PPMO-2026-000007-001', 'asset-units/qr-25.png', NULL, 'available', NULL, NULL, 'good', 'Student Services Building', '2026-10-09 06:07:17', '2026-10-09 06:07:17'),
(26, 7, 'BCP-PPMO-2026-000007-002', 'asset-units/qr-26.png', NULL, 'available', NULL, NULL, 'good', 'Student Services Building', '2026-10-09 06:07:17', '2026-10-09 06:07:18'),
(27, 8, 'BCP-PPMO-2026-000008-001', 'asset-units/qr-27.png', 'LG-AC-2026-027', 'available', NULL, NULL, 'good', 'Building B , Room 204', '2026-10-09 06:07:34', '2026-10-09 06:07:34'),
(28, 9, 'BCP-PPMO-2026-000009-001', 'asset-units/qr-28.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:07:58', '2026-10-09 06:07:58'),
(29, 9, 'BCP-PPMO-2026-000009-002', 'asset-units/qr-29.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:07:58', '2026-10-09 06:07:59'),
(30, 9, 'BCP-PPMO-2026-000009-003', 'asset-units/qr-30.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:07:59', '2026-10-09 06:07:59'),
(31, 9, 'BCP-PPMO-2026-000009-004', 'asset-units/qr-31.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:07:59', '2026-10-09 06:07:59'),
(32, 9, 'BCP-PPMO-2026-000009-005', 'asset-units/qr-32.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:07:59', '2026-10-09 06:07:59'),
(33, 10, 'BCP-PPMO-2026-000010-001', 'asset-units/qr-33.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:10:56', '2026-10-09 06:10:57'),
(34, 10, 'BCP-PPMO-2026-000010-002', 'asset-units/qr-34.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:10:57', '2026-10-09 06:10:57'),
(35, 10, 'BCP-PPMO-2026-000010-003', 'asset-units/qr-35.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:10:57', '2026-10-09 06:10:57'),
(36, 10, 'BCP-PPMO-2026-000010-004', 'asset-units/qr-36.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:10:57', '2026-10-09 06:10:57'),
(37, 10, 'BCP-PPMO-2026-000010-005', 'asset-units/qr-37.png', NULL, 'available', NULL, NULL, 'good', 'IT Office - Room 204', '2026-10-09 06:10:57', '2026-10-09 06:10:58'),
(38, 10, 'BCP-PPMO-2026-000010-006', 'asset-units/qr-38.png', NULL, 'available', 2, NULL, 'good', 'IT Office - Room 204', '2026-10-09 10:15:24', '2026-10-09 10:15:25'),
(39, 10, 'BCP-PPMO-2026-000010-007', 'asset-units/qr-39.png', NULL, 'available', 2, NULL, 'good', 'IT Office - Room 204', '2026-10-09 10:15:36', '2026-10-09 10:15:37');

-- --------------------------------------------------------

--
-- Table structure for table `asset_unit_movements`
--

CREATE TABLE `asset_unit_movements` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `asset_unit_id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED NOT NULL,
  `movement_type` varchar(50) NOT NULL,
  `from_department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `to_department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `from_custodian_id` char(36) DEFAULT NULL,
  `to_custodian_id` char(36) DEFAULT NULL,
  `reference_type` varchar(50) DEFAULT NULL,
  `reference_id` bigint(20) UNSIGNED DEFAULT NULL,
  `remarks` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `asset_unit_movements`
--

INSERT INTO `asset_unit_movements` (`id`, `asset_unit_id`, `asset_id`, `movement_type`, `from_department_id`, `to_department_id`, `from_custodian_id`, `to_custodian_id`, `reference_type`, `reference_id`, `remarks`, `created_at`, `updated_at`) VALUES
(1, 4, 4, 'assignment', NULL, 2, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'asset_assignment', 1, NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(2, 5, 4, 'assignment', NULL, 2, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'asset_assignment', 2, NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(3, 6, 4, 'assignment', NULL, 2, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'asset_assignment', 3, NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(4, 7, 4, 'assignment', NULL, 2, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'asset_assignment', 4, NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(5, 8, 4, 'assignment', NULL, 2, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'asset_assignment', 5, NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(6, 14, 4, 'assignment', NULL, 2, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'asset_assignment', 6, NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(7, 5, 4, 'transfer', 2, 1, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'asset_transfer', 3, 'G', '2026-10-08 08:38:54', '2026-10-08 08:38:54'),
(8, 5, 4, 'transfer', 1, 2, 'ab24f4b6-baf7-420c-ac56-136608a8483b', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'asset_transfer', 4, 'G', '2026-10-08 08:48:13', '2026-10-08 08:48:13');

-- --------------------------------------------------------

--
-- Table structure for table `assignment_history`
--

CREATE TABLE `assignment_history` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `assignment_id` bigint(20) UNSIGNED DEFAULT NULL,
  `asset_id` bigint(20) UNSIGNED DEFAULT NULL,
  `employee_id` char(36) DEFAULT NULL,
  `event_type` varchar(60) NOT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `performed_by` char(36) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `assignment_history`
--

INSERT INTO `assignment_history` (`id`, `assignment_id`, `asset_id`, `employee_id`, `event_type`, `payload`, `performed_by`, `created_at`, `updated_at`) VALUES
(1, 1, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'created', '{\"quantity\":1,\"status\":\"active\",\"selected_units\":[4],\"available_before\":9}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(2, 2, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'created', '{\"quantity\":1,\"status\":\"active\",\"selected_units\":[5],\"available_before\":8}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(3, 3, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'created', '{\"quantity\":1,\"status\":\"active\",\"selected_units\":[6],\"available_before\":7}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(4, 4, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'created', '{\"quantity\":1,\"status\":\"active\",\"selected_units\":[7],\"available_before\":6}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(5, 5, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'created', '{\"quantity\":1,\"status\":\"active\",\"selected_units\":[8],\"available_before\":5}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(6, 6, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'created', '{\"quantity\":1,\"status\":\"active\",\"selected_units\":[14],\"available_before\":4}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 07:13:19', '2026-10-08 07:13:19');

-- --------------------------------------------------------

--
-- Table structure for table `assignment_notifications`
--

CREATE TABLE `assignment_notifications` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `assignment_id` bigint(20) UNSIGNED DEFAULT NULL,
  `asset_id` bigint(20) UNSIGNED DEFAULT NULL,
  `recipient_id` char(36) DEFAULT NULL,
  `recipient_role` varchar(80) DEFAULT NULL,
  `type` varchar(60) NOT NULL,
  `title` varchar(180) NOT NULL,
  `message` text DEFAULT NULL,
  `read_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `assignment_notifications`
--

INSERT INTO `assignment_notifications` (`id`, `assignment_id`, `asset_id`, `recipient_id`, `recipient_role`, `type`, `title`, `message`, `read_at`, `created_at`, `updated_at`) VALUES
(1, 1, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Employee', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(2, 1, 4, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Property Custodian', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(3, 1, 4, NULL, 'Department Head', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(4, 1, 4, NULL, 'System Administrator', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(5, 2, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Employee', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(6, 2, 4, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Property Custodian', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(7, 2, 4, NULL, 'Department Head', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(8, 2, 4, NULL, 'System Administrator', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(9, 3, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Employee', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(10, 3, 4, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Property Custodian', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(11, 3, 4, NULL, 'Department Head', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(12, 3, 4, NULL, 'System Administrator', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(13, 4, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Employee', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(14, 4, 4, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Property Custodian', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(15, 4, 4, NULL, 'Department Head', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(16, 4, 4, NULL, 'System Administrator', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(17, 5, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Employee', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(18, 5, 4, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Property Custodian', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(19, 5, 4, NULL, 'Department Head', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(20, 5, 4, NULL, 'System Administrator', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(21, 6, 4, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Employee', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(22, 6, 4, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Property Custodian', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(23, 6, 4, NULL, 'Department Head', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(24, 6, 4, NULL, 'System Administrator', 'assignment_approved', 'Assignment approved', 'Dell OptiPlex 7010 Desktop Computer (1 unit(s)) for Ronalyn S Paragas.', NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19');

-- --------------------------------------------------------

--
-- Table structure for table `audit_asset_counts`
--

CREATE TABLE `audit_asset_counts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `audit_id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED NOT NULL,
  `expected_quantity` int(11) NOT NULL DEFAULT 0,
  `counted_quantity` int(11) DEFAULT NULL,
  `variance` int(11) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'uncounted',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `asset_name_snapshot` varchar(255) DEFAULT NULL,
  `property_number_snapshot` varchar(255) DEFAULT NULL,
  `department_id_snapshot` bigint(20) UNSIGNED DEFAULT NULL,
  `department_name_snapshot` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `audit_asset_counts`
--

INSERT INTO `audit_asset_counts` (`id`, `audit_id`, `asset_id`, `expected_quantity`, `counted_quantity`, `variance`, `status`, `notes`, `created_at`, `updated_at`, `asset_name_snapshot`, `property_number_snapshot`, `department_id_snapshot`, `department_name_snapshot`) VALUES
(1, 1, 5, 5, 5, 0, 'matched', NULL, '2026-10-06 23:28:54', '2026-10-06 23:29:17', 'Ergonomic Executive Chair', 'PROP - 2026-0911', 1, 'Logistics'),
(2, 4, 5, 5, 5, 0, 'matched', NULL, '2026-10-08 07:10:01', '2026-10-08 07:30:06', 'Ergonomic Executive Chair', 'PROP - 2026-0911', 1, 'Logistics'),
(3, 5, 5, 5, 5, 0, 'matched', NULL, '2026-10-08 07:35:50', '2026-10-08 07:40:05', 'Ergonomic Executive Chair', 'PROP - 2026-0911', 1, 'Logistics'),
(4, 6, 5, 5, NULL, NULL, 'uncounted', NULL, '2026-10-08 08:20:44', '2026-10-08 08:20:44', 'Ergonomic Executive Chair', 'PROP - 2026-0911', 1, 'Logistics'),
(5, 7, 4, 10, 9, -1, 'variance', NULL, '2026-10-08 08:21:11', '2026-10-09 08:31:26', 'Dell OptiPlex 7010 Desktop Computer', 'BCP - IT - 2026-000145', 2, 'Information  Technology');

-- --------------------------------------------------------

--
-- Table structure for table `audit_scans`
--

CREATE TABLE `audit_scans` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `audit_id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED NOT NULL,
  `asset_unit_id` bigint(20) UNSIGNED DEFAULT NULL,
  `found_department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `result` varchar(20) NOT NULL,
  `scanned_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `ocr_scan_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `audit_scans`
--

INSERT INTO `audit_scans` (`id`, `audit_id`, `asset_id`, `asset_unit_id`, `found_department_id`, `result`, `scanned_at`, `ocr_scan_id`) VALUES
(1, 4, 4, NULL, 1, 'wrong_department', '2026-10-08 15:10:50', NULL),
(2, 5, 4, 4, 1, 'unexpected', '2026-10-08 15:45:15', NULL),
(3, 5, 4, 5, 1, 'unexpected', '2026-10-08 15:53:16', NULL),
(4, 7, 4, 4, 1, 'wrong_department', '2026-10-08 16:21:26', NULL),
(5, 7, 4, 5, 2, 'verified', '2026-10-09 16:30:39', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `audit_supply_counts`
--

CREATE TABLE `audit_supply_counts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `audit_id` bigint(20) UNSIGNED NOT NULL,
  `supply_id` bigint(20) UNSIGNED NOT NULL,
  `expected_quantity` int(11) NOT NULL DEFAULT 0,
  `counted_quantity` int(11) DEFAULT NULL,
  `variance` int(11) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'uncounted',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `clearance_requests`
--

CREATE TABLE `clearance_requests` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` char(36) NOT NULL,
  `status` varchar(40) NOT NULL DEFAULT 'pending',
  `decision` varchar(40) NOT NULL DEFAULT 'pending',
  `missing_items` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`missing_items`)),
  `verified_items` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`verified_items`)),
  `accountability_form_ids` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`accountability_form_ids`)),
  `notes` text DEFAULT NULL,
  `finalized_by` char(36) DEFAULT NULL,
  `finalized_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `damage_reports`
--

CREATE TABLE `damage_reports` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED DEFAULT NULL,
  `asset_unit_id` bigint(20) UNSIGNED DEFAULT NULL,
  `reported_by` char(36) DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `incident_type` varchar(30) NOT NULL DEFAULT 'damaged',
  `incident_date` date DEFAULT NULL,
  `severity` varchar(40) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `assessment_notes` text DEFAULT NULL,
  `assessed_by` char(36) DEFAULT NULL,
  `assessed_at` timestamp NULL DEFAULT NULL,
  `photo_path` varchar(255) DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `disposal_reference` varchar(120) DEFAULT NULL,
  `resolved_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `deleted_user_histories`
--

CREATE TABLE `deleted_user_histories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `deleted_user_id` char(36) NOT NULL,
  `employee_id` varchar(40) DEFAULT NULL,
  `first_name` varchar(80) DEFAULT NULL,
  `middle_name` varchar(80) DEFAULT NULL,
  `last_name` varchar(80) DEFAULT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `email` varchar(160) NOT NULL,
  `role` varchar(80) NOT NULL,
  `department` varchar(160) DEFAULT NULL,
  `status` varchar(40) NOT NULL,
  `deleted_by_id` char(36) DEFAULT NULL,
  `deleted_by_name` varchar(255) DEFAULT NULL,
  `deleted_by_email` varchar(160) DEFAULT NULL,
  `deleted_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `departments`
--

CREATE TABLE `departments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(32) NOT NULL,
  `name` varchar(160) NOT NULL,
  `location` varchar(160) DEFAULT NULL,
  `head_user_id` char(36) DEFAULT NULL,
  `custodian_user_id` char(36) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `departments`
--

INSERT INTO `departments` (`id`, `code`, `name`, `location`, `head_user_id`, `custodian_user_id`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'LG', 'Logistics', 'Main', NULL, NULL, 1, '2026-10-05 23:04:14', '2026-10-05 23:04:14'),
(2, 'IT', 'Information  Technology', 'MV', NULL, NULL, 1, '2026-10-06 23:15:15', '2026-10-06 23:15:15');

-- --------------------------------------------------------

--
-- Table structure for table `gate_passes`
--

CREATE TABLE `gate_passes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `gate_pass_number` varchar(40) DEFAULT NULL,
  `asset_id` bigint(20) UNSIGNED DEFAULT NULL,
  `purpose` text DEFAULT NULL,
  `valid_until` timestamp NULL DEFAULT NULL,
  `qr_code_path` varchar(255) DEFAULT NULL,
  `approved_by` char(36) DEFAULT NULL,
  `returned_at` timestamp NULL DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `rejection_reason` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `requested_by` char(36) DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `destination` varchar(255) DEFAULT NULL,
  `vehicle` varchar(255) DEFAULT NULL,
  `driver` varchar(255) DEFAULT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `condition_before` varchar(40) DEFAULT NULL,
  `condition_after` varchar(40) DEFAULT NULL,
  `release_date` timestamp NULL DEFAULT NULL,
  `receiving_signature` text DEFAULT NULL,
  `receiving_photo_path` varchar(255) DEFAULT NULL,
  `security_remarks` text DEFAULT NULL,
  `attachment_path` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `maintenance_records`
--

CREATE TABLE `maintenance_records` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED NOT NULL,
  `asset_unit_id` bigint(20) UNSIGNED DEFAULT NULL,
  `type` varchar(60) NOT NULL,
  `priority` varchar(30) NOT NULL DEFAULT 'medium',
  `status` varchar(40) NOT NULL DEFAULT 'scheduled',
  `technician` varchar(160) DEFAULT NULL,
  `scheduled_at` timestamp NULL DEFAULT NULL,
  `completed_at` timestamp NULL DEFAULT NULL,
  `cost` decimal(14,2) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2026_07_14_000001_create_pcms_core_tables', 1),
(2, '2026_07_18_000002_create_users_table', 1),
(3, '2026_07_19_233919_create_sessions_table', 1),
(4, '2026_07_20_000001_expand_workflow_tables', 1),
(5, '2026_07_21_000001_add_payload_to_activity_logs_table', 1),
(6, '2026_07_21_120000_add_requester_department_workflow_fields', 1),
(7, '2026_07_21_121000_add_missing_user_profile_columns', 1),
(8, '2026_07_21_122000_add_missing_user_role_department_columns', 1),
(9, '2026_07_21_123000_add_missing_activity_log_columns', 1),
(10, '2026_07_21_124000_add_missing_activity_log_timestamps', 1),
(11, '2026_07_21_125000_add_deleted_at_to_assets', 1),
(12, '2026_07_21_130000_expand_purchase_request_lifecycle_fields', 1),
(13, '2026_07_21_140000_align_users_table_for_uuid_primary_keys', 1),
(14, '2026_07_22_000000_fix_sessions_user_id_to_uuid', 1),
(15, '2026_07_23_000001_add_due_date_to_asset_assignments', 1),
(16, '2026_07_23_000002_create_audit_scans_table', 1),
(17, '2026_07_23_000003_add_found_department_id_to_anomaly_alerts', 1),
(18, '2026_07_23_000004_add_purchase_request_id_to_assets', 1),
(19, '2026_07_30_000001_add_quantity_to_assets_table', 1),
(20, '2026_07_30_000002_enhance_asset_assignments', 1),
(21, '2026_07_31_000001_enhance_asset_transfer_workflow', 1),
(22, '2026_07_31_000002_enhance_requester_gate_pass_documents', 1),
(23, '2026_07_31_000003_enhance_universal_request_form', 1),
(24, '2026_07_31_000004_add_missing_columns_to_supplies_table', 1),
(25, '2026_08_10_000001_add_unit_price_to_supplies_table', 1),
(26, '2026_08_12_000001_add_walk_in_fields_to_purchase_requests', 1),
(27, '2026_08_16_000001_add_ai_explanation_to_anomaly_alerts', 1),
(28, '2026_08_17_000001_add_anomaly_reference_to_transfer_notifications', 1),
(29, '2026_08_18_000001_add_walk_in_approval_verification_to_purchase_requests', 1),
(30, '2026_08_19_000001_add_release_receipt_fields_to_purchase_requests', 1),
(31, '2026_08_20_000001_make_requested_by_nullable_on_purchase_requests', 1),
(32, '2026_08_20_000002_backfill_asset_available_quantities', 1),
(33, '2026_08_21_080017_add_missing_physical_audits_columns', 1),
(34, '2026_08_21_081734_add_missing_anomaly_alerts_columns', 1),
(35, '2026_08_21_110753_add_missing_stock_movements_columns', 1),
(36, '2026_08_21_110829_add_missing_purchase_requests_columns', 1),
(37, '2026_08_21_111306_add_missing_gate_passes_columns', 1),
(38, '2026_08_23_000001_add_accountability_links_to_clearance_requests', 1),
(39, '2026_08_23_000002_add_ocr_scan_to_audit_scans', 1),
(40, '2026_08_24_000001_add_department_id_to_supplies_table', 1),
(41, '2026_08_24_000001_create_asset_units_table', 1),
(42, '2026_08_24_000002_add_asset_unit_tracking_to_assignments_and_transfers', 1),
(43, '2026_08_24_000002_add_unit_to_supplies_table', 1),
(44, '2026_08_24_000003_add_low_stock_requisition_fields_to_purchase_requests', 1),
(45, '2026_08_24_000003_create_asset_unit_movements_table', 1),
(46, '2026_08_24_000004_backfill_asset_units', 1),
(47, '2026_08_24_000004_complete_damage_and_disposal_workflow', 1),
(48, '2026_08_24_000005_create_system_settings_table', 1),
(49, '2026_08_24_000005_reconcile_asset_unit_inventory', 1),
(50, '2026_08_29_000001_add_login_protection_to_users_table', 1),
(51, '2026_08_31_000001_add_requester_frequency_anomaly_tracking', 1),
(52, '2026_09_13_000001_add_procurement_request_link', 1),
(53, '2026_09_14_000001_add_procurement_tracking_fields', 1),
(54, '2026_09_16_000001_create_otp_verifications_table', 1),
(55, '2026_09_17_000001_add_write_off_category_to_stock_movements', 1),
(56, '2026_09_17_000002_add_incident_date_to_damage_reports', 1),
(57, '2026_09_18_000001_add_purchase_request_id_to_asset_assignments', 1),
(58, '2026_09_22_000001_add_qr_code_path_to_asset_units', 1),
(59, '2026_09_24_000003_add_asset_unit_id_to_damage_reports', 1),
(60, '2026_09_24_000004_add_asset_unit_id_to_maintenance_records', 1),
(61, '2026_09_25_000001_add_supply_audits', 1),
(62, '2026_09_25_000002_create_audit_asset_counts_table', 1),
(63, '2026_10_06_000001_add_physical_audit_asset_snapshots', 2),
(64, '2026_10_08_000001_add_asset_unit_id_to_audit_scans', 3),
(65, '2026_10_10_000001_create_deleted_user_histories_table', 4);

-- --------------------------------------------------------

--
-- Table structure for table `ocr_scans`
--

CREATE TABLE `ocr_scans` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `extracted_payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`extracted_payload`)),
  `confidence_score` decimal(5,2) NOT NULL DEFAULT 0.00,
  `confirmed_by` char(36) DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `ocr_scans`
--

INSERT INTO `ocr_scans` (`id`, `asset_id`, `image_path`, `extracted_payload`, `confidence_score`, `confirmed_by`, `payload`, `status`, `created_at`, `updated_at`) VALUES
(1, NULL, 'ocr-scans/NUEnQj5J3DYh1tp1wYAbaLtEsD0NUUZVoKYZZDcF.png', '{\"image_name\":\"2.png\",\"image_size\":43005,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"BCP - IT - 2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"details\":{\"property_number\":\"BCP - IT - 2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.55,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.96,\"purchase_cost\":0.97,\"quantity\":0,\"warranty_until\":0.96,\"condition\":0.92},\"field_details\":{\"property_number\":{\"value\":\"BCP - IT - 2026-000145\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Dell OptiPlex 7010 Desktop Computer\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"Dell\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"OptiPlex 7010 MT\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"DELL7H4K92X1\",\"confidence\":0.55,\"status\":\"review\"},\"description\":{\"value\":\"Desktop computer assigned to the Information Technology\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"for\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"IT Office - Room 204\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\"2025-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"purchase_cost\":{\"value\":\"42500.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"warranty_until\":{\"value\":\"2028-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"condition\":{\"value\":\"Good\",\"confidence\":0.92,\"status\":\"detected\"}},\"items\":[]}', 98.01, NULL, NULL, 'active', '2026-10-06 23:10:36', '2026-10-06 23:10:36'),
(2, NULL, 'ocr-scans/obdwRXOep1YRPxmDbJNewMkpgWaHGA75nA9pBCCW.png', '{\"image_name\":\"2.png\",\"image_size\":43005,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"BCP - IT - 2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"details\":{\"property_number\":\"BCP - IT - 2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.55,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.96,\"purchase_cost\":0.97,\"quantity\":0,\"warranty_until\":0.96,\"condition\":0.92},\"field_details\":{\"property_number\":{\"value\":\"BCP - IT - 2026-000145\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Dell OptiPlex 7010 Desktop Computer\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"Dell\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"OptiPlex 7010 MT\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"DELL7H4K92X1\",\"confidence\":0.55,\"status\":\"review\"},\"description\":{\"value\":\"Desktop computer assigned to the Information Technology\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"for\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"IT Office - Room 204\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\"2025-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"purchase_cost\":{\"value\":\"42500.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"warranty_until\":{\"value\":\"2028-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"condition\":{\"value\":\"Good\",\"confidence\":0.92,\"status\":\"detected\"}},\"items\":[]}', 98.01, NULL, NULL, 'active', '2026-10-06 23:14:52', '2026-10-06 23:14:52'),
(3, 4, 'ocr-scans/II4w8qTN4Tss2OLeg3XcHGDQru7aEPwFXENz2V7B.png', '{\"image_name\":\"2.png\",\"image_size\":43005,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"BCP - IT - 2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"details\":{\"property_number\":\"BCP - IT - 2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.55,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.96,\"purchase_cost\":0.97,\"quantity\":0,\"warranty_until\":0.96,\"condition\":0.92},\"field_details\":{\"property_number\":{\"value\":\"BCP - IT - 2026-000145\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Dell OptiPlex 7010 Desktop Computer\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"Dell\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"OptiPlex 7010 MT\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"DELL7H4K92X1\",\"confidence\":0.55,\"status\":\"review\"},\"description\":{\"value\":\"Desktop computer assigned to the Information Technology\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"for\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"IT Office - Room 204\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\"2025-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"purchase_cost\":{\"value\":\"42500.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"warranty_until\":{\"value\":\"2028-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"condition\":{\"value\":\"Good\",\"confidence\":0.92,\"status\":\"detected\"}},\"items\":[]}', 98.01, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'active', '2026-10-06 23:17:00', '2026-10-06 23:17:19'),
(4, 5, 'ocr-scans/jmloVkvV3H6w4H6iX2b3JBpxY08breEbasPiF8Ur.jpg', '{\"image_name\":\"4.png\",\"image_size\":102428,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\": PROP - 2026-0911\",\"asset_name\":\"Ergonomic Executive Chair\",\"brand\":\"ErgoPro\",\"model\":\"Comfort - X\",\"serial_number\":\"EP - CH - 2026-011\",\"description\":\"Mesh backrest , adjustable lumbar support , 3D armrests\",\"department\":\"Logistics Office\",\"location\":\"Building A , Room 302\",\"purchase_date\":\": 2026-09-20 Supplier Name : Workplace Solutions Co.\",\"purchase_cost\":\"12500.00\",\"quantity\":\"1\"},\"details\":{\"property_number\":\": PROP - 2026-0911\",\"asset_name\":\"Ergonomic Executive Chair\",\"brand\":\"ErgoPro\",\"model\":\"Comfort - X\",\"serial_number\":\"EP - CH - 2026-011\",\"description\":\"Mesh backrest , adjustable lumbar support , 3D armrests\",\"department\":\"Logistics Office\",\"location\":\"Building A , Room 302\",\"purchase_date\":\": 2026-09-20 Supplier Name : Workplace Solutions Co.\",\"purchase_cost\":\"12500.00\",\"quantity\":\"1\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\": PROP - 2026-0911\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Ergonomic Executive Chair\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"ErgoPro\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"Comfort - X\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"EP - CH - 2026-011\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Mesh backrest , adjustable lumbar support , 3D armrests\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Logistics Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Building A , Room 302\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-20 Supplier Name : Workplace Solutions Co.\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"12500.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"1\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 96.43, '502b863a-bcb7-11f1-a6cd-00e0202394ea', NULL, 'active', '2026-10-06 23:23:24', '2026-10-06 23:24:04'),
(5, NULL, 'ocr-scans/OQcumrAYFaE6GC2zbfuRlTuiPOPeqLtWTIKNX5Cv.jpg', '{\"image_name\":\"4.png\",\"image_size\":102428,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\": PROP - 2026-0911\",\"asset_name\":\"Ergonomic Executive Chair\",\"brand\":\"ErgoPro\",\"model\":\"Comfort - X\",\"serial_number\":\"EP - CH - 2026-011\",\"description\":\"Mesh backrest , adjustable lumbar support , 3D armrests\",\"department\":\"Logistics Office\",\"location\":\"Building A , Room 302\",\"purchase_date\":\": 2026-09-20 Supplier Name : Workplace Solutions Co.\",\"purchase_cost\":\"12500.00\",\"quantity\":\"1\"},\"details\":{\"property_number\":\": PROP - 2026-0911\",\"asset_name\":\"Ergonomic Executive Chair\",\"brand\":\"ErgoPro\",\"model\":\"Comfort - X\",\"serial_number\":\"EP - CH - 2026-011\",\"description\":\"Mesh backrest , adjustable lumbar support , 3D armrests\",\"department\":\"Logistics Office\",\"location\":\"Building A , Room 302\",\"purchase_date\":\": 2026-09-20 Supplier Name : Workplace Solutions Co.\",\"purchase_cost\":\"12500.00\",\"quantity\":\"1\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\": PROP - 2026-0911\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Ergonomic Executive Chair\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"ErgoPro\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"Comfort - X\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"EP - CH - 2026-011\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Mesh backrest , adjustable lumbar support , 3D armrests\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Logistics Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Building A , Room 302\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-20 Supplier Name : Workplace Solutions Co.\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"12500.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"1\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 96.42, NULL, NULL, 'active', '2026-10-08 04:23:05', '2026-10-08 04:23:05'),
(6, NULL, 'ocr-scans/dZBEmZGdn6YEs8d2TbHd5Ca8TQxnKCJBbHD0B3rS.jpg', '{\"image_name\":\"3.png\",\"image_size\":83598,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"asset_name\":\"Laptop\",\"brand\":\"Dell\",\"model\":\"Latitude 5430\",\"serial_number\":\"SN - DL - 99824X\",\"purchase_date\":\": 2026-09-15\",\"purchase_cost\":\"55000.00\",\"quantity\":\"1\"},\"details\":{\"asset_name\":\"Laptop\",\"brand\":\"Dell\",\"model\":\"Latitude 5430\",\"serial_number\":\"SN - DL - 99824X\",\"purchase_date\":\": 2026-09-15\",\"purchase_cost\":\"55000.00\",\"quantity\":\"1\"},\"field_confidence\":{\"property_number\":0,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.55,\"description\":0,\"department\":0,\"location\":0,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"asset_name\":{\"value\":\"Laptop\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"Dell\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"Latitude 5430\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"SN - DL - 99824X\",\"confidence\":0.55,\"status\":\"review\"},\"description\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"department\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"location\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"purchase_date\":{\"value\":\": 2026-09-15\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"55000.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"1\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[{\"asset_name\":\"Laptop\",\"brand\":\"Dell\",\"model\":\"Latitude 5430\",\"serial_number\":\"SN - DL - 99824X\",\"purchase_cost\":\"55000.00\",\"quantity\":\"1\"},{\"asset_name\":\"Computer\",\"serial_number\":\"Description\",\"quantity\":\"1\",\"description\":\"Intel i7 , 16GB\"},{\"serial_number\":\"RAM , 512GB\",\"quantity\":\"1\"},{\"serial_number\":\"with Supnorrt\",\"quantity\":\"1\"},{\"serial_number\":\"512GB SSD\",\"quantity\":\"1\"},{\"asset_name\":\"Received Date\",\"brand\":\"September\",\"model\":\"15 , 2026\",\"quantity\":\"1\"}]}', 97.96, NULL, NULL, 'active', '2026-10-08 04:24:51', '2026-10-08 04:24:51'),
(7, NULL, 'ocr-scans/uRRs397mCdV7To0Ve9Bhzi46Tiy599gZtsOVCVfC.jpg', '{\"image_name\":\"3.png\",\"image_size\":83598,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"asset_name\":\"Laptop\",\"brand\":\"Dell\",\"model\":\"Latitude 5430\",\"serial_number\":\"SN - DL - 99824X\",\"purchase_date\":\": 2026-09-15\",\"purchase_cost\":\"55000.00\",\"quantity\":\"1\"},\"details\":{\"asset_name\":\"Laptop\",\"brand\":\"Dell\",\"model\":\"Latitude 5430\",\"serial_number\":\"SN - DL - 99824X\",\"purchase_date\":\": 2026-09-15\",\"purchase_cost\":\"55000.00\",\"quantity\":\"1\"},\"field_confidence\":{\"property_number\":0,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.55,\"description\":0,\"department\":0,\"location\":0,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"asset_name\":{\"value\":\"Laptop\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"Dell\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"Latitude 5430\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"SN - DL - 99824X\",\"confidence\":0.55,\"status\":\"review\"},\"description\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"department\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"location\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"purchase_date\":{\"value\":\": 2026-09-15\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"55000.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"1\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[{\"asset_name\":\"Laptop\",\"brand\":\"Dell\",\"model\":\"Latitude 5430\",\"serial_number\":\"SN - DL - 99824X\",\"purchase_cost\":\"55000.00\",\"quantity\":\"1\"},{\"asset_name\":\"Computer\",\"serial_number\":\"Description\",\"quantity\":\"1\",\"description\":\"Intel i7 , 16GB\"},{\"serial_number\":\"RAM , 512GB\",\"quantity\":\"1\"},{\"serial_number\":\"with Supnorrt\",\"quantity\":\"1\"},{\"serial_number\":\"512GB SSD\",\"quantity\":\"1\"},{\"asset_name\":\"Received Date\",\"brand\":\"September\",\"model\":\"15 , 2026\",\"quantity\":\"1\"}]}', 97.96, NULL, NULL, 'active', '2026-10-08 04:25:09', '2026-10-08 04:25:09'),
(8, NULL, 'ocr-scans/iQJ036LXdBWdmVGUUJVhHz9NVCQ5YLZ3oUsSstUS.jpg', '{\"image_name\":\"6.png\",\"image_size\":59612,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\": PROP-2026-0915\",\"asset_name\":\"Steel Filing Cabinet\",\"brand\":\"SteelSafe\",\"model\":\"FC-4D\",\"serial_number\":\"SS-FC-2026-018\",\"description\":\"Four-drawer cabinet with central locking mechanism\",\"department\":\"Guidance Office\",\"location\":\"Student Services Building\",\"purchase_date\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"purchase_cost\":\"8750.00\",\"quantity\":\"2\"},\"details\":{\"property_number\":\": PROP-2026-0915\",\"asset_name\":\"Steel Filing Cabinet\",\"brand\":\"SteelSafe\",\"model\":\"FC-4D\",\"serial_number\":\"SS-FC-2026-018\",\"description\":\"Four-drawer cabinet with central locking mechanism\",\"department\":\"Guidance Office\",\"location\":\"Student Services Building\",\"purchase_date\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"purchase_cost\":\"8750.00\",\"quantity\":\"2\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\": PROP-2026-0915\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Steel Filing Cabinet\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"SteelSafe\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"FC-4D\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"SS-FC-2026-018\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Four-drawer cabinet with central locking mechanism\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Guidance Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Student Services Building\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"8750.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"2\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 98.26, NULL, NULL, 'active', '2026-10-09 05:57:10', '2026-10-09 05:57:10'),
(9, NULL, 'ocr-scans/bHLpAkvGTQgitOKogQGkEQoDzVFDY3Ub9QCGFotP.jpg', '{\"image_name\":\"6.png\",\"image_size\":59612,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\": PROP-2026-0915\",\"asset_name\":\"Steel Filing Cabinet\",\"brand\":\"SteelSafe\",\"model\":\"FC-4D\",\"serial_number\":\"SS-FC-2026-018\",\"description\":\"Four-drawer cabinet with central locking mechanism\",\"department\":\"Guidance Office\",\"location\":\"Student Services Building\",\"purchase_date\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"purchase_cost\":\"8750.00\",\"quantity\":\"2\"},\"details\":{\"property_number\":\": PROP-2026-0915\",\"asset_name\":\"Steel Filing Cabinet\",\"brand\":\"SteelSafe\",\"model\":\"FC-4D\",\"serial_number\":\"SS-FC-2026-018\",\"description\":\"Four-drawer cabinet with central locking mechanism\",\"department\":\"Guidance Office\",\"location\":\"Student Services Building\",\"purchase_date\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"purchase_cost\":\"8750.00\",\"quantity\":\"2\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\": PROP-2026-0915\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Steel Filing Cabinet\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"SteelSafe\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"FC-4D\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"SS-FC-2026-018\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Four-drawer cabinet with central locking mechanism\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Guidance Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Student Services Building\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"8750.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"2\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 98.26, NULL, NULL, 'active', '2026-10-09 05:57:49', '2026-10-09 05:57:49'),
(10, NULL, 'ocr-scans/x1SL5ZblnUCYDhbGwkhYU5K3Sr53DTYlHKtzJ2BF.jpg', '{\"image_name\":\"5.png\",\"image_size\":52577,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"PROP-2026-0914\",\"asset_name\":\"Hub\",\"brand\":\"HP\",\"model\":\"LaserJet Pro M404dn\",\"serial_number\":\"HP-PR-2026-033\",\"description\":\"Monochrome printing , automatic duplex , network-ready\",\"department\":\"Registrar\'s Office\",\"location\":\"Administration Building , Room 105\",\"purchase_date\":\": 2026-09-22 Supplier Name : Office\",\"purchase_cost\":\"15900.00\",\"quantity\":\"1\"},\"details\":{\"property_number\":\"PROP-2026-0914\",\"asset_name\":\"Hub\",\"brand\":\"HP\",\"model\":\"LaserJet Pro M404dn\",\"serial_number\":\"HP-PR-2026-033\",\"description\":\"Monochrome printing , automatic duplex , network-ready\",\"department\":\"Registrar\'s Office\",\"location\":\"Administration Building , Room 105\",\"purchase_date\":\": 2026-09-22 Supplier Name : Office\",\"purchase_cost\":\"15900.00\",\"quantity\":\"1\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\"PROP-2026-0914\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Hub\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"HP\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"LaserJet Pro M404dn\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"HP-PR-2026-033\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Monochrome printing , automatic duplex , network-ready\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Registrar\'s Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Administration Building , Room 105\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-22 Supplier Name : Office\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"15900.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"1\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 98.01, NULL, NULL, 'active', '2026-10-09 05:59:39', '2026-10-09 05:59:39'),
(11, NULL, 'ocr-scans/NVMGHukjAiylL8LpGIYnqChru22qYgYnJuHTAQaS.jpg', '{\"image_name\":\"6.png\",\"image_size\":59612,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"PROP-2026-0915\",\"asset_name\":\"Steel Filing Cabinet\",\"brand\":\"SteelSafe\",\"model\":\"FC-4D\",\"serial_number\":\"SS-FC-2026-018\",\"description\":\"Four-drawer cabinet with central locking mechanism\",\"department\":\"Guidance Office\",\"location\":\"Student Services Building\",\"purchase_date\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"purchase_cost\":\"8750.00\",\"quantity\":\"2\"},\"details\":{\"property_number\":\"PROP-2026-0915\",\"asset_name\":\"Steel Filing Cabinet\",\"brand\":\"SteelSafe\",\"model\":\"FC-4D\",\"serial_number\":\"SS-FC-2026-018\",\"description\":\"Four-drawer cabinet with central locking mechanism\",\"department\":\"Guidance Office\",\"location\":\"Student Services Building\",\"purchase_date\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"purchase_cost\":\"8750.00\",\"quantity\":\"2\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\"PROP-2026-0915\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Steel Filing Cabinet\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"SteelSafe\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"FC-4D\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"SS-FC-2026-018\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Four-drawer cabinet with central locking mechanism\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Guidance Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Student Services Building\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"8750.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"2\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 98.27, NULL, NULL, 'active', '2026-10-09 05:59:50', '2026-10-09 05:59:50'),
(12, NULL, 'ocr-scans/LYwdWY6EPdpVtBusPX0e6hxWMzQaY9gFfyKPW6ga.png', '{\"image_name\":\"2.png\",\"image_size\":43005,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"BCP-IT-2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"details\":{\"property_number\":\"BCP-IT-2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.55,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.96,\"purchase_cost\":0.97,\"quantity\":0,\"warranty_until\":0.96,\"condition\":0.92},\"field_details\":{\"property_number\":{\"value\":\"BCP-IT-2026-000145\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Dell OptiPlex 7010 Desktop Computer\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"Dell\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"OptiPlex 7010 MT\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"DELL7H4K92X1\",\"confidence\":0.55,\"status\":\"review\"},\"description\":{\"value\":\"Desktop computer assigned to the Information Technology\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"for\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"IT Office - Room 204\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\"2025-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"purchase_cost\":{\"value\":\"42500.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"warranty_until\":{\"value\":\"2028-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"condition\":{\"value\":\"Good\",\"confidence\":0.92,\"status\":\"detected\"}},\"items\":[]}', 98.01, NULL, NULL, 'active', '2026-10-09 06:06:26', '2026-10-09 06:06:26'),
(13, 6, 'ocr-scans/5F4ofwKQOriAKOHNDGblanwhBZTF7KHqUoMqOshK.jpg', '{\"image_name\":\"5.png\",\"image_size\":52577,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"PROP-2026-0914\",\"asset_name\":\"Hub\",\"brand\":\"HP\",\"model\":\"LaserJet Pro M404dn\",\"serial_number\":\"HP-PR-2026-033\",\"description\":\"Monochrome printing , automatic duplex , network-ready\",\"department\":\"Registrar\'s Office\",\"location\":\"Administration Building , Room 105\",\"purchase_date\":\": 2026-09-22 Supplier Name : Office\",\"purchase_cost\":\"15900.00\",\"quantity\":\"1\"},\"details\":{\"property_number\":\"PROP-2026-0914\",\"asset_name\":\"Hub\",\"brand\":\"HP\",\"model\":\"LaserJet Pro M404dn\",\"serial_number\":\"HP-PR-2026-033\",\"description\":\"Monochrome printing , automatic duplex , network-ready\",\"department\":\"Registrar\'s Office\",\"location\":\"Administration Building , Room 105\",\"purchase_date\":\": 2026-09-22 Supplier Name : Office\",\"purchase_cost\":\"15900.00\",\"quantity\":\"1\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\"PROP-2026-0914\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Hub\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"HP\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"LaserJet Pro M404dn\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"HP-PR-2026-033\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Monochrome printing , automatic duplex , network-ready\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Registrar\'s Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Administration Building , Room 105\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-22 Supplier Name : Office\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"15900.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"1\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 98.01, '502b863a-bcb7-11f1-a6cd-00e0202394ea', NULL, 'active', '2026-10-09 06:06:48', '2026-10-09 06:07:02'),
(14, 7, 'ocr-scans/jzjwEWZe9vUHzJFc8wOPYnyKOqmY3wxo3rf02QPc.jpg', '{\"image_name\":\"6.png\",\"image_size\":59612,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"PROP-2026-0915\",\"asset_name\":\"Steel Filing Cabinet\",\"brand\":\"SteelSafe\",\"model\":\"FC-4D\",\"serial_number\":\"SS-FC-2026-018\",\"description\":\"Four-drawer cabinet with central locking mechanism\",\"department\":\"Guidance Office\",\"location\":\"Student Services Building\",\"purchase_date\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"purchase_cost\":\"8750.00\",\"quantity\":\"2\"},\"details\":{\"property_number\":\"PROP-2026-0915\",\"asset_name\":\"Steel Filing Cabinet\",\"brand\":\"SteelSafe\",\"model\":\"FC-4D\",\"serial_number\":\"SS-FC-2026-018\",\"description\":\"Four-drawer cabinet with central locking mechanism\",\"department\":\"Guidance Office\",\"location\":\"Student Services Building\",\"purchase_date\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"purchase_cost\":\"8750.00\",\"quantity\":\"2\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\"PROP-2026-0915\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Steel Filing Cabinet\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"SteelSafe\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"FC-4D\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"SS-FC-2026-018\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Four-drawer cabinet with central locking mechanism\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Guidance Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Student Services Building\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-23 Supplier Name : Secure Storage Systems\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"8750.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"2\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 98.26, '502b863a-bcb7-11f1-a6cd-00e0202394ea', NULL, 'active', '2026-10-09 06:07:09', '2026-10-09 06:07:18'),
(15, 8, 'ocr-scans/C5794tGjowpC9DMDKUqf6L5v2ELSb6kf9l0cF9r5.jpg', '{\"image_name\":\"7.png\",\"image_size\":59587,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"PROP-2026-0916\",\"asset_name\":\"Split - Type Air Conditioner\",\"brand\":\"LG\",\"model\":\"DualCool 1.5HP\",\"serial_number\":\"LG-AC-2026-027\",\"description\":\"Inverter technology , energy-saving , remote-controlled\",\"department\":\"Faculty Office\",\"location\":\"Building B , Room 204\",\"purchase_date\":\": 2026-09-24 Supplier Name : Cooling Appliances\",\"purchase_cost\":\"32500.00\",\"quantity\":\"1\"},\"details\":{\"property_number\":\"PROP-2026-0916\",\"asset_name\":\"Split - Type Air Conditioner\",\"brand\":\"LG\",\"model\":\"DualCool 1.5HP\",\"serial_number\":\"LG-AC-2026-027\",\"description\":\"Inverter technology , energy-saving , remote-controlled\",\"department\":\"Faculty Office\",\"location\":\"Building B , Room 204\",\"purchase_date\":\": 2026-09-24 Supplier Name : Cooling Appliances\",\"purchase_cost\":\"32500.00\",\"quantity\":\"1\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\"PROP-2026-0916\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Split - Type Air Conditioner\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"LG\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"DualCool 1.5HP\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"LG-AC-2026-027\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Inverter technology , energy-saving , remote-controlled\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Faculty Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Building B , Room 204\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-24 Supplier Name : Cooling Appliances\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"32500.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"1\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 98.11, '502b863a-bcb7-11f1-a6cd-00e0202394ea', NULL, 'active', '2026-10-09 06:07:25', '2026-10-09 06:07:34'),
(16, 9, 'ocr-scans/yoOXPkDKsTsdc9dMqhS9SpYz5W1y9e0PojRfTtI7.png', '{\"image_name\":\"2.png\",\"image_size\":43005,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"BCP-IT-2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"details\":{\"property_number\":\"BCP-IT-2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.55,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.96,\"purchase_cost\":0.97,\"quantity\":0,\"warranty_until\":0.96,\"condition\":0.92},\"field_details\":{\"property_number\":{\"value\":\"BCP-IT-2026-000145\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Dell OptiPlex 7010 Desktop Computer\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"Dell\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"OptiPlex 7010 MT\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"DELL7H4K92X1\",\"confidence\":0.55,\"status\":\"review\"},\"description\":{\"value\":\"Desktop computer assigned to the Information Technology\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"for\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"IT Office - Room 204\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\"2025-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"purchase_cost\":{\"value\":\"42500.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"warranty_until\":{\"value\":\"2028-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"condition\":{\"value\":\"Good\",\"confidence\":0.92,\"status\":\"detected\"}},\"items\":[]}', 98.04, '502b863a-bcb7-11f1-a6cd-00e0202394ea', NULL, 'active', '2026-10-09 06:07:49', '2026-10-09 06:07:59'),
(17, 10, 'ocr-scans/ubaxE1VztSKxzOap0XGdfkq6HCpTBU2fKF8vAeDR.png', '{\"image_name\":\"2.png\",\"image_size\":43005,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"BCP-IT-2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"details\":{\"property_number\":\"BCP-IT-2026-000145\",\"asset_name\":\"Dell OptiPlex 7010 Desktop Computer\",\"brand\":\"Dell\",\"model\":\"OptiPlex 7010 MT\",\"serial_number\":\"DELL7H4K92X1\",\"description\":\"Desktop computer assigned to the Information Technology\",\"department\":\"for\",\"location\":\"IT Office - Room 204\",\"purchase_date\":\"2025-03-15\",\"purchase_cost\":\"42500.00\",\"warranty_until\":\"2028-03-15\",\"condition\":\"Good\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.55,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.96,\"purchase_cost\":0.97,\"quantity\":0,\"warranty_until\":0.96,\"condition\":0.92},\"field_details\":{\"property_number\":{\"value\":\"BCP-IT-2026-000145\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Dell OptiPlex 7010 Desktop Computer\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"Dell\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"OptiPlex 7010 MT\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"DELL7H4K92X1\",\"confidence\":0.55,\"status\":\"review\"},\"description\":{\"value\":\"Desktop computer assigned to the Information Technology\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"for\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"IT Office - Room 204\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\"2025-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"purchase_cost\":{\"value\":\"42500.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"warranty_until\":{\"value\":\"2028-03-15\",\"confidence\":0.96,\"status\":\"detected\"},\"condition\":{\"value\":\"Good\",\"confidence\":0.92,\"status\":\"detected\"}},\"items\":[]}', 98.01, '502b863a-bcb7-11f1-a6cd-00e0202394ea', NULL, 'active', '2026-10-09 06:10:48', '2026-10-09 06:10:58'),
(18, NULL, 'ocr-scans/VtBDJV7DARb8k5OvrinbeJDF2TTiFLwJvqG4Tmkt.jpg', '{\"image_name\":\"5.png\",\"image_size\":52577,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\": PROP - 2026-0914\",\"asset_name\":\"Hub\",\"brand\":\"HP\",\"model\":\"LaserJet Pro M404dn\",\"serial_number\":\"HP - PR - 2026-033\",\"description\":\"Monochrome printing , automatic duplex , network - ready\",\"department\":\"Registrar\'s Office\",\"location\":\"Administration Building , Room 105\",\"purchase_date\":\": 2026-09-22 Supplier Name : Office\",\"purchase_cost\":\"15900.00\",\"quantity\":\"1\"},\"details\":{\"property_number\":\": PROP - 2026-0914\",\"asset_name\":\"Hub\",\"brand\":\"HP\",\"model\":\"LaserJet Pro M404dn\",\"serial_number\":\"HP - PR - 2026-033\",\"description\":\"Monochrome printing , automatic duplex , network - ready\",\"department\":\"Registrar\'s Office\",\"location\":\"Administration Building , Room 105\",\"purchase_date\":\": 2026-09-22 Supplier Name : Office\",\"purchase_cost\":\"15900.00\",\"quantity\":\"1\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\": PROP - 2026-0914\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Hub\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"HP\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"LaserJet Pro M404dn\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"HP - PR - 2026-033\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Monochrome printing , automatic duplex , network - ready\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Registrar\'s Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Administration Building , Room 105\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-22 Supplier Name : Office\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"15900.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"1\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 97.97, NULL, NULL, 'active', '2026-10-09 08:32:36', '2026-10-09 08:32:36');
INSERT INTO `ocr_scans` (`id`, `asset_id`, `image_path`, `extracted_payload`, `confidence_score`, `confirmed_by`, `payload`, `status`, `created_at`, `updated_at`) VALUES
(19, NULL, 'ocr-scans/8OTu31GuFNZrDjRzBYpBH3221cq50WsfFD0e3p0u.jpg', '{\"image_name\":\"5.png\",\"image_size\":52577,\"mime_type\":\"image\\/png\",\"success\":true,\"fields\":{\"property_number\":\"PROP-2026-0914\",\"asset_name\":\"Hub\",\"brand\":\"HP\",\"model\":\"LaserJet Pro M404dn\",\"serial_number\":\"HP-PR-2026-033\",\"description\":\"Monochrome printing, automatic duplex, network-ready\",\"department\":\"Registrar\'s Office\",\"location\":\"Administration Building , Room 105\",\"purchase_date\":\": 2026-09-22 Supplier Name : Office\",\"purchase_cost\":\"15900.00\",\"quantity\":\"1\"},\"details\":{\"property_number\":\"PROP-2026-0914\",\"asset_name\":\"Hub\",\"brand\":\"HP\",\"model\":\"LaserJet Pro M404dn\",\"serial_number\":\"HP-PR-2026-033\",\"description\":\"Monochrome printing, automatic duplex, network-ready\",\"department\":\"Registrar\'s Office\",\"location\":\"Administration Building , Room 105\",\"purchase_date\":\": 2026-09-22 Supplier Name : Office\",\"purchase_cost\":\"15900.00\",\"quantity\":\"1\"},\"field_confidence\":{\"property_number\":0.97,\"asset_name\":0.92,\"brand\":0.92,\"manufacturer\":0,\"model\":0.92,\"serial_number\":0.97,\"description\":0.9,\"department\":0.92,\"location\":0.92,\"purchase_date\":0.45,\"purchase_cost\":0.97,\"quantity\":0.99,\"warranty_until\":0,\"condition\":0},\"field_details\":{\"property_number\":{\"value\":\"PROP-2026-0914\",\"confidence\":0.97,\"status\":\"detected\"},\"asset_name\":{\"value\":\"Hub\",\"confidence\":0.92,\"status\":\"detected\"},\"brand\":{\"value\":\"HP\",\"confidence\":0.92,\"status\":\"detected\"},\"manufacturer\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"model\":{\"value\":\"LaserJet Pro M404dn\",\"confidence\":0.92,\"status\":\"detected\"},\"serial_number\":{\"value\":\"HP-PR-2026-033\",\"confidence\":0.97,\"status\":\"detected\"},\"description\":{\"value\":\"Monochrome printing, automatic duplex, network-ready\",\"confidence\":0.9,\"status\":\"detected\"},\"department\":{\"value\":\"Registrar\'s Office\",\"confidence\":0.92,\"status\":\"detected\"},\"location\":{\"value\":\"Administration Building , Room 105\",\"confidence\":0.92,\"status\":\"detected\"},\"purchase_date\":{\"value\":\": 2026-09-22 Supplier Name : Office\",\"confidence\":0.45,\"status\":\"review\"},\"purchase_cost\":{\"value\":\"15900.00\",\"confidence\":0.97,\"status\":\"detected\"},\"quantity\":{\"value\":\"1\",\"confidence\":0.99,\"status\":\"detected\"},\"warranty_until\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"},\"condition\":{\"value\":null,\"confidence\":0,\"status\":\"missing\"}},\"items\":[]}', 98.01, NULL, NULL, 'active', '2026-10-09 08:36:44', '2026-10-09 08:36:44');

-- --------------------------------------------------------

--
-- Table structure for table `otp_verifications`
--

CREATE TABLE `otp_verifications` (
  `id` char(36) NOT NULL,
  `user_id` char(36) NOT NULL,
  `otp_hash` varchar(255) NOT NULL,
  `expires_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `attempts` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `is_used` tinyint(1) NOT NULL DEFAULT 0,
  `used_at` timestamp NULL DEFAULT NULL,
  `last_sent_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `otp_verifications`
--

INSERT INTO `otp_verifications` (`id`, `user_id`, `otp_hash`, `expires_at`, `attempts`, `is_used`, `used_at`, `last_sent_at`, `created_at`, `updated_at`) VALUES
('01a0f1cc-73cf-71ba-bf74-b93109d7faba', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$BgAHAy1ADEkvLUb9LB1oseZrXZtgNE4JWemPUVpI7gtF1.lctxpr2', '2026-09-30 10:11:59', 0, 1, '2026-09-30 02:11:59', '2026-09-30 02:11:43', '2026-09-30 02:11:43', '2026-09-30 02:11:59'),
('01a0f1cd-c79a-7270-98c6-ba264bc2f854', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$7Nov37XTQCRUZnr1MaDuJuG57Ql.yMyQKxuH39nWuQlIKayEQDd8O', '2026-09-30 10:13:18', 0, 1, '2026-09-30 02:13:18', '2026-09-30 02:13:10', '2026-09-30 02:13:10', '2026-09-30 02:13:18'),
('01a10b9e-d1e2-70de-b253-fe93bb2da8a1', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$DAVlLbhCDUnEbTFf6.4.NekNn5Cu4CNwwNQjOjl5Nz.cbe43vOlJ6', '2026-10-05 10:32:24', 0, 1, '2026-10-05 02:32:24', '2026-10-05 02:32:00', '2026-10-05 02:32:00', '2026-10-05 02:32:24'),
('01a10c39-9c2d-73d8-ae3b-6dd7ec4e37f8', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$AK8UDJko4HD4o4zmRzzatue0GfizhQJFCUZE8fV2uLhWtO9bUJHti', '2026-10-05 13:21:23', 0, 1, '2026-10-05 05:21:23', '2026-10-05 05:21:03', '2026-10-05 05:21:04', '2026-10-05 05:21:23'),
('01a10c4a-dbb8-735b-b421-8c762db96479', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '$2y$12$EFIOYXgGdWi8y9/OKYugteIn4IFqmvrnsX17DM8XcIVkGCY0fKcCC', '2026-10-05 13:40:09', 0, 1, '2026-10-05 05:40:09', '2026-10-05 05:39:54', '2026-10-05 05:39:54', '2026-10-05 05:40:09'),
('01a11000-efbc-73df-92d5-faedaae1ab38', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$so67Mq5ACZ3RUZOcdqcBUejcmkBqQjX9ua6I8ZJk0wEMlwHWgxepW', '2026-10-06 06:59:59', 0, 1, '2026-10-05 22:59:59', '2026-10-05 22:57:38', '2026-10-05 22:57:39', '2026-10-05 22:59:59'),
('01a11005-0f92-716c-9af0-226da7b00e6c', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '$2y$12$NqYP.hCwYqhEmIO1pOyOzeVhz5wXNWq9WjfXgVUFyY.b0u2/Vue0S', '2026-10-06 07:02:24', 0, 1, '2026-10-05 23:02:24', '2026-10-05 23:02:09', '2026-10-05 23:02:09', '2026-10-05 23:02:24'),
('01a1101d-4854-72b6-9fe7-7a182fb181b5', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$OGdZldutyhtZvOpYZCRQ8.JuwNEnzeWmpu3tFp3akNIAzW9llbhRG', '2026-10-06 07:28:52', 1, 1, '2026-10-05 23:28:52', '2026-10-05 23:28:36', '2026-10-05 23:28:36', '2026-10-05 23:28:52'),
('01a110ae-799a-72e1-a573-8fbf0d11c3e2', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$M8eAeGKpVZL0lUfTqA.2SON1AFx51dBYUaEAMs/Q6zKfo0uTKXgnS', '2026-10-06 10:07:28', 0, 1, '2026-10-06 02:07:28', '2026-10-06 02:07:11', '2026-10-06 02:07:12', '2026-10-06 02:07:28'),
('01a111e3-9102-72e1-92ad-28917da24729', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$cOrL8Z1d6pbAkyu2zbqncuB76gkEsjImcBYCkwve5UYMij7un4glq', '2026-10-06 15:45:01', 0, 1, '2026-10-06 07:45:01', '2026-10-06 07:44:48', '2026-10-06 07:44:48', '2026-10-06 07:45:01'),
('01a1152b-579d-7175-932c-1fcc4fcc6f39', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$daegRsNFuk3p/Yv6IpJIVuB.gUjboQG3PfnH7Hwx3ti13yPW6U0CG', '2026-10-07 07:02:18', 0, 1, '2026-10-06 23:02:18', '2026-10-06 23:02:04', '2026-10-06 23:02:04', '2026-10-06 23:02:18'),
('01a1152d-e1b1-7301-8ef3-90f00879f5e1', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '$2y$12$TrH4WBfgPASqddKjtsL1k.oj7oisPoi6poFeGF4cDUgAaz/IuyNc2', '2026-10-07 07:05:21', 0, 1, '2026-10-06 23:05:21', '2026-10-06 23:04:50', '2026-10-06 23:04:50', '2026-10-06 23:05:21'),
('01a115d4-95cd-71cf-90bd-e07585896cb7', '80e15bba-5e4d-4fc6-b940-a9e57c836527', '$2y$12$9/rVBAV15jiBqHgBeeUNYulQcPndGWBqkDlzTt.OgMyrtFsIouKsq', '2026-10-07 10:07:08', 0, 1, '2026-10-07 02:07:08', '2026-10-07 02:06:55', '2026-10-07 02:06:55', '2026-10-07 02:07:08'),
('01a11b64-d3fe-73b8-bf26-88c8d25f7a76', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$ui80B5kDnvS0AIsjBHpBKuvDH26IkhnDRfr4wQN/rExx8x3cLQkXm', '2026-10-08 12:03:09', 0, 1, '2026-10-08 04:03:09', '2026-10-08 04:02:35', '2026-10-08 04:02:35', '2026-10-08 04:03:09'),
('01a11b6c-dc62-7009-9981-3dbec69c3fac', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '$2y$12$tJoHO.3RfF06RQ7ANWx99Om4YRwPNx1mEWm/UAGvPPnmST22TMsiu', '2026-10-08 12:11:33', 0, 1, '2026-10-08 04:11:33', '2026-10-08 04:11:21', '2026-10-08 04:11:21', '2026-10-08 04:11:33'),
('01a11b89-168b-7333-9846-30dcbcc591fd', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$esEDfxr/I.RDNKT5EeFynuqx9N3P58OBBtPmJGnt8m/BVjQbRJjR.', '2026-10-08 12:42:26', 0, 1, '2026-10-08 04:42:26', '2026-10-08 04:42:11', '2026-10-08 04:42:11', '2026-10-08 04:42:26'),
('01a11fb1-4ef6-717f-a1ee-25a3ad22968f', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$w8PViAkH4SZrvzrEoifkGOMV81as4R6hOyyj8Gah4rN3OTlMYFE5a', '2026-10-09 08:04:57', 0, 1, '2026-10-09 00:04:57', '2026-10-09 00:04:35', '2026-10-09 00:04:36', '2026-10-09 00:04:57'),
('01a11fb2-8dc2-7081-a87c-9b6f9540f60c', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '$2y$12$t5jtxcw/0sHSpDG8gH8O4.1Ewh7wm3BoefLVP/cZJU.vmxqSQQS9u', '2026-10-09 08:06:41', 0, 1, '2026-10-09 00:06:41', '2026-10-09 00:05:57', '2026-10-09 00:05:57', '2026-10-09 00:06:41'),
('01a120af-b752-73e0-abab-86daf6047f71', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$HGy3IJgxR.jZO6r2m4qwmusrwvjJF5.jdVNhXpPFKt3tA0baipJA2', '2026-10-09 12:43:48', 0, 1, '2026-10-09 04:43:48', '2026-10-09 04:42:27', '2026-10-09 04:42:29', '2026-10-09 04:43:48'),
('01a120ed-b43c-714c-82aa-d67d9de07b3e', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$8YGwD2wOCVnZldSMLZHDdeV9KJEJtfhqfI7DL18jJHvjI82VapoJm', '2026-10-09 13:50:22', 0, 1, '2026-10-09 05:50:22', '2026-10-09 05:50:11', '2026-10-09 05:50:11', '2026-10-09 05:50:22'),
('01a120fa-3ed7-7010-b01d-cd3ba9c3dfb4', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$qfSex63iAZVBsrqFbkEDcuDKM9ytHzoXopE.NrJuSGsLbHyPvXOsW', '2026-10-09 14:04:05', 0, 1, '2026-10-09 06:04:05', '2026-10-09 06:03:53', '2026-10-09 06:03:53', '2026-10-09 06:04:05'),
('01a1210a-4b02-7088-b987-5f35a197e215', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$y./WchyEPhZP4CebxojqGub0l7SKhP3mWTJtgBkAfp5TSeIPJu3Qy', '2026-10-09 14:21:45', 0, 1, '2026-10-09 06:21:45', '2026-10-09 06:21:25', '2026-10-09 06:21:25', '2026-10-09 06:21:45'),
('01a12111-41cf-736f-8ec7-a9b3d1fbb45f', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$uybgvloJSuGJNEzqS2VMH.6pWs2.A8BcQNxiOcM/eM1bhfE.dC.HC', '2026-10-09 14:29:13', 0, 1, '2026-10-09 06:29:13', '2026-10-09 06:29:01', '2026-10-09 06:29:01', '2026-10-09 06:29:13'),
('01a12118-279d-7223-941c-c5b135bf3195', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '$2y$12$RGhx9C6c1pimoohXnRcE6u7/4Ei92DnuSHrVaoMLyL45QIczk9M0q', '2026-10-09 14:37:03', 0, 1, '2026-10-09 06:37:03', '2026-10-09 06:36:33', '2026-10-09 06:36:33', '2026-10-09 06:37:03'),
('01a1211d-1fdc-719b-a6ad-6b04a6c295ea', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$uUImK.ADi/8wKibr/WuBX.geSMo7.l802DpbseVuw/mkaS5oGXcOa', '2026-10-09 14:43:31', 0, 1, '2026-10-09 06:43:31', '2026-10-09 06:41:59', '2026-10-09 06:41:59', '2026-10-09 06:43:31'),
('01a12134-28f3-7214-a914-fdc51ddc609c', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$tHDjlvDAtxkbeihO6TbVRO8hI3wEZ83UD1FGl24rBimevwiHZPvb.', '2026-10-09 15:13:12', 0, 1, '2026-10-09 07:13:12', '2026-10-09 07:07:08', '2026-10-09 07:07:08', '2026-10-09 07:13:12'),
('01a12139-e369-708e-9874-ed398bb6de66', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$UMCtJv9W6kkS7D2jPf9.1OglIlaZzUIA3MUR8zU31KRYQltEuhwTG', '2026-10-09 15:13:34', 0, 1, '2026-10-09 07:13:34', '2026-10-09 07:13:24', '2026-10-09 07:13:24', '2026-10-09 07:13:34'),
('01a1213b-0afb-7209-93c2-790e4c402f1b', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '$2y$12$/LUP0/mTGEWm1aiYro0MO.us55i6h0IeOEkspKYWg7u3Sl7.4f/hW', '2026-10-09 15:15:05', 0, 1, '2026-10-09 07:15:05', '2026-10-09 07:14:39', '2026-10-09 07:14:39', '2026-10-09 07:15:05'),
('01a12141-d12f-7058-81aa-cda25f47bebc', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$cyowr1T6s/hggWoa/xpTO.cgz54I3LePdhd/ZvnqgvaNx6Ychsll6', '2026-10-09 15:22:14', 0, 1, '2026-10-09 07:22:14', '2026-10-09 07:22:03', '2026-10-09 07:22:03', '2026-10-09 07:22:14'),
('01a12142-7f82-724d-81d8-f9d99d3df146', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '$2y$12$sHDptDPZ.cxgTvoaV/tiTeW61mmlcan1A1pnIo1fsXXAw3BaoDDsS', '2026-10-09 15:23:06', 0, 1, '2026-10-09 07:23:06', '2026-10-09 07:22:48', '2026-10-09 07:22:48', '2026-10-09 07:23:06'),
('01a12146-9e06-73ed-8279-cdc8807ec8d5', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$mtpgbKcgcH26fdFIbe8M8Ovq263nuKb1P/t.lDaE.ayF3uhFulHI6', '2026-10-09 15:27:29', 0, 1, '2026-10-09 07:27:29', '2026-10-09 07:27:18', '2026-10-09 07:27:18', '2026-10-09 07:27:29'),
('01a1215a-59d1-7091-94e7-a2be39d3be21', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$3R0TkaS/pTRLhmrV33xXq.pfVJILsnkl2GFBEAeoDTTvgOsUi1zKG', '2026-10-09 15:49:01', 0, 1, '2026-10-09 07:49:01', '2026-10-09 07:48:51', '2026-10-09 07:48:51', '2026-10-09 07:49:01'),
('01a12160-1f63-7377-821e-3660377a1284', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$KEwdi6MhaH20ZGct.f.3MuxP6FVIG3O8mVopVdEE1OR8n8A/HI2tu', '2026-10-09 15:55:20', 0, 1, '2026-10-09 07:55:20', '2026-10-09 07:55:10', '2026-10-09 07:55:10', '2026-10-09 07:55:20'),
('01a12166-0380-708b-9ad1-29b99d99381d', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '$2y$12$h6E1Kfi/VH9VPPRrHPyyteJ.PO4HfMj4IsC/D9w9fXrSgbjdCw/S.', '2026-10-09 16:02:01', 0, 1, '2026-10-09 08:02:01', '2026-10-09 08:01:36', '2026-10-09 08:01:36', '2026-10-09 08:02:01'),
('01a1216f-7365-700e-900c-dee27aefc0fa', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$jCdXU.D6IuJoHTHURFwMG.5fO4aynmbqmT2f/nARumoyx09eeDR2.', '2026-10-09 16:12:19', 0, 1, '2026-10-09 08:12:19', '2026-10-09 08:11:54', '2026-10-09 08:11:54', '2026-10-09 08:12:19'),
('01a12175-da3e-7108-91ad-7fc5eb348167', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$fQKtZs/AEs5DvpJZXFeVAecQLjBM7rji34hf5K.dfRqU3ENq.2TfK', '2026-10-09 16:19:09', 0, 1, '2026-10-09 08:19:09', '2026-10-09 08:18:54', '2026-10-09 08:18:54', '2026-10-09 08:19:09'),
('01a1217e-b037-72b0-8f67-b92908f7e085', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$LabVP4FNwnDGpw7sZwKRbOleVP/GlfgBWvaJFIuQhNGUndgEcBTt6', '2026-10-09 16:28:45', 0, 1, '2026-10-09 08:28:45', '2026-10-09 08:28:33', '2026-10-09 08:28:33', '2026-10-09 08:28:45'),
('01a12194-f746-727b-8b69-d1b317cda1be', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$u.QhBybeQzg5.hpD/YzDm.gcnJ//Lyw1tb.4Yj3BpxB7QvOkaxu72', '2026-10-09 16:53:05', 0, 1, '2026-10-09 08:53:05', '2026-10-09 08:52:53', '2026-10-09 08:52:53', '2026-10-09 08:53:05'),
('01a121b2-1eee-73d9-8047-b274f1b08c37', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$qW0Lbgn3qv6NeU6QybAjDO1xKQo6rKAo.VRIpbdXnxhpjz.rOOPwi', '2026-10-09 17:24:53', 0, 1, '2026-10-09 09:24:53', '2026-10-09 09:24:43', '2026-10-09 09:24:43', '2026-10-09 09:24:53'),
('01a121b4-e44f-7109-9ee9-7eb255fba38f', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$H8PscZKrBS8i/dCzPv4bNeua0VwND18FTv9nYUwdATkv9JuZgZBsm', '2026-10-09 17:27:56', 0, 1, '2026-10-09 09:27:56', '2026-10-09 09:27:45', '2026-10-09 09:27:45', '2026-10-09 09:27:56'),
('01a121da-4849-7173-8142-98e003a6ce3d', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$0I4KqqvMR9pMyHPDNrxYXeDXyX4WUfovuQc2C1NfjdHtboP/JI4.6', '2026-10-09 18:08:59', 0, 1, '2026-10-09 10:08:59', '2026-10-09 10:08:35', '2026-10-09 10:08:35', '2026-10-09 10:08:59'),
('01a1cef2-9e58-7211-b783-cdbd4f14b9ba', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$J1R8Sg/Svvbtlx6uGfu9uOx848BfVHE6SUiz/ajfo45aUr9BiN2CW', '2026-11-12 08:49:42', 0, 1, '2026-11-12 00:49:42', '2026-11-12 00:49:28', '2026-11-12 00:49:29', '2026-11-12 00:49:42'),
('01a1ceff-ba1c-7243-9a43-4b1718575620', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$2jt9QuL8Bm5TvqkwnL23yerL17T.XFFTJMpYRlaroLUPZcgq1F2vy', '2026-11-12 09:03:57', 0, 1, '2026-11-12 01:03:57', '2026-11-12 01:03:48', '2026-11-12 01:03:48', '2026-11-12 01:03:57'),
('01a22a67-f401-7214-874c-1ec02a5308e2', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '$2y$12$vTbVE4/giUauNUu/EQ/Yi.QaycXtHMDpfLr2AYXeVb9zwT0c6VZ/C', '2026-11-30 03:03:17', 0, 1, '2026-11-29 19:03:17', '2026-11-29 19:03:04', '2026-11-29 19:03:05', '2026-11-29 19:03:17');

-- --------------------------------------------------------

--
-- Table structure for table `physical_audits`
--

CREATE TABLE `physical_audits` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `audit_number` varchar(40) DEFAULT NULL,
  `area` varchar(180) DEFAULT NULL,
  `audit_type` varchar(20) NOT NULL DEFAULT 'assets',
  `auditor_id` char(36) DEFAULT NULL,
  `scheduled_at` timestamp NULL DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `asset_snapshot_created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `physical_audits`
--

INSERT INTO `physical_audits` (`id`, `audit_number`, `area`, `audit_type`, `auditor_id`, `scheduled_at`, `payload`, `status`, `created_at`, `updated_at`, `department_id`, `asset_snapshot_created_at`) VALUES
(1, 'AUD-2026-000001', 'First Audit 2026', 'assets', '502b863a-bcb7-11f1-a6cd-00e0202394ea', '2026-10-05 16:00:00', NULL, 'completed', '2026-10-06 00:30:38', '2026-10-06 23:29:41', 1, NULL),
(2, 'AUD-2025-TEST-LG-001', 'TEST DATA - Logistics 2025 Mid-Year Audit', 'assets', NULL, '2025-04-15 01:00:00', NULL, 'completed', '2026-10-06 02:12:38', '2026-10-06 02:12:38', 1, '2025-04-15 01:00:00'),
(3, 'AUD-2025-TEST-LG-002', 'TEST DATA - Logistics 2025 Year-End Audit', 'assets', NULL, '2025-10-15 01:00:00', NULL, 'completed', '2026-10-06 02:12:39', '2026-10-06 02:12:39', 1, '2025-10-15 01:00:00'),
(4, 'AUD-2026-000004', 'MV', 'assets', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-07 16:00:00', NULL, 'completed', '2026-10-08 07:10:01', '2026-10-08 07:32:06', 1, '2026-10-08 07:10:01'),
(5, 'AUD-2026-000005', 'MV', 'assets', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-07 16:00:00', NULL, 'scheduled', '2026-10-08 07:35:50', '2026-10-08 07:35:50', 1, '2026-10-08 07:35:50'),
(6, 'AUD-2026-000006', 'MV', 'assets', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 16:00:00', NULL, 'scheduled', '2026-10-08 08:20:44', '2026-10-08 08:20:44', 1, '2026-10-08 08:20:44'),
(7, 'AUD-2026-000007', 'MV', 'assets', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 16:00:00', NULL, 'scheduled', '2026-10-08 08:21:11', '2026-10-08 08:21:11', 2, '2026-10-08 08:21:11');

-- --------------------------------------------------------

--
-- Table structure for table `purchase_requests`
--

CREATE TABLE `purchase_requests` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `procurement_for_request_id` bigint(20) UNSIGNED DEFAULT NULL,
  `request_number` varchar(40) DEFAULT NULL,
  `requested_by` char(36) DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `replenishment_supply_id` bigint(20) UNSIGNED DEFAULT NULL,
  `auto_generated` tinyint(1) NOT NULL DEFAULT 0,
  `current_stage` varchar(40) DEFAULT NULL,
  `priority` varchar(30) DEFAULT NULL,
  `total_amount` decimal(14,2) DEFAULT NULL,
  `date_needed` date DEFAULT NULL,
  `expected_delivery_date` timestamp NULL DEFAULT NULL,
  `stock_received_date` timestamp NULL DEFAULT NULL,
  `received_quantity` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`received_quantity`)),
  `qc_status` varchar(255) DEFAULT 'pending',
  `qc_notes` text DEFAULT NULL,
  `qc_performed_by` char(36) DEFAULT NULL,
  `qc_performed_at` timestamp NULL DEFAULT NULL,
  `receiving_notes` text DEFAULT NULL,
  `receiving_photo_path` varchar(255) DEFAULT NULL,
  `procurement_status` varchar(255) DEFAULT 'draft',
  `procurement_timeline` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`procurement_timeline`)),
  `attachment_path` varchar(255) DEFAULT NULL,
  `workflow_destination` varchar(40) DEFAULT NULL,
  `timeline` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`timeline`)),
  `workflow_history` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`workflow_history`)),
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `request_type` varchar(40) DEFAULT NULL,
  `is_walk_in` tinyint(1) NOT NULL DEFAULT 0,
  `walk_in_created_by` char(36) DEFAULT NULL,
  `walk_in_requester_name` varchar(255) DEFAULT NULL,
  `walk_in_requester_contact` varchar(255) DEFAULT NULL,
  `walk_in_has_account` tinyint(1) NOT NULL DEFAULT 0,
  `walk_in_notes` text DEFAULT NULL,
  `department_name` varchar(255) DEFAULT NULL,
  `unit` varchar(255) DEFAULT NULL,
  `branch` varchar(255) DEFAULT NULL,
  `purpose` text DEFAULT NULL,
  `requested_by_name` varchar(255) DEFAULT NULL,
  `line_items` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`line_items`)),
  `released_by` char(36) DEFAULT NULL,
  `released_at` timestamp NULL DEFAULT NULL,
  `receipt_number` varchar(40) DEFAULT NULL,
  `receipt_document_path` varchar(255) DEFAULT NULL,
  `receipt_generated_at` timestamp NULL DEFAULT NULL,
  `rejection_reason` text DEFAULT NULL,
  `revision_notes` text DEFAULT NULL,
  `revision_requested_at` timestamp NULL DEFAULT NULL,
  `more_information_notes` text DEFAULT NULL,
  `more_information_requested_at` timestamp NULL DEFAULT NULL,
  `return_for_review_notes` text DEFAULT NULL,
  `returned_for_review_at` timestamp NULL DEFAULT NULL,
  `conditional_approval_notes` text DEFAULT NULL,
  `escalation_notes` text DEFAULT NULL,
  `escalated_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `approval_document_path` varchar(255) DEFAULT NULL,
  `approval_status` varchar(40) NOT NULL DEFAULT 'not_required',
  `verified_by` char(36) DEFAULT NULL,
  `verified_at` timestamp NULL DEFAULT NULL,
  `verification_notes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `purchase_requests`
--

INSERT INTO `purchase_requests` (`id`, `procurement_for_request_id`, `request_number`, `requested_by`, `department_id`, `replenishment_supply_id`, `auto_generated`, `current_stage`, `priority`, `total_amount`, `date_needed`, `expected_delivery_date`, `stock_received_date`, `received_quantity`, `qc_status`, `qc_notes`, `qc_performed_by`, `qc_performed_at`, `receiving_notes`, `receiving_photo_path`, `procurement_status`, `procurement_timeline`, `attachment_path`, `workflow_destination`, `timeline`, `workflow_history`, `payload`, `status`, `request_type`, `is_walk_in`, `walk_in_created_by`, `walk_in_requester_name`, `walk_in_requester_contact`, `walk_in_has_account`, `walk_in_notes`, `department_name`, `unit`, `branch`, `purpose`, `requested_by_name`, `line_items`, `released_by`, `released_at`, `receipt_number`, `receipt_document_path`, `receipt_generated_at`, `rejection_reason`, `revision_notes`, `revision_requested_at`, `more_information_notes`, `more_information_requested_at`, `return_for_review_notes`, `returned_for_review_at`, `conditional_approval_notes`, `escalation_notes`, `escalated_at`, `created_at`, `updated_at`, `approval_document_path`, `approval_status`, `verified_by`, `verified_at`, `verification_notes`) VALUES
(1, NULL, 'REQ-2026-000001', NULL, 1, NULL, 0, 'released', 'normal', 50.00, '2026-10-06', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'supplies_inventory_release', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-06T07:07:27+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"released\",\"timestamp\":\"2026-10-06T07:08:16+00:00\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"},{\"stage\":\"Walk-in Approval Document Verification\",\"status\":\"verified\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"notes\":null,\"timestamp\":\"2026-10-06T07:08:08+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Almond Gugulan', '09500427138', 0, NULL, 'Logistics', 'Pcs', 'Main', 'Need', 'Almond Gugulan', '[{\"qty\":5,\"quantity\":5,\"unit\":\"unit\",\"item\":\"Ballpen\",\"particular\":\"Ballpen\",\"description\":\"Pen\",\"remarks\":null,\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":1,\"workflow_destination\":\"supplies_inventory_release\",\"procurement_required\":false,\"available_quantity\":500,\"availability_status\":\"Available\",\"unit_price\":10,\"unitPrice\":10,\"amount\":50,\"estimated_cost\":50,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-05 23:08:16', 'RR-2026-000001', 'release-receipts/receipt-1.html', '2026-10-05 23:08:17', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-05 23:07:27', '2026-10-05 23:08:17', 'walk-in-approval-documents/UQRACjoCyan42R93ssyC45tqEjO1lRgKSQibznOj.jpg', 'verified', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-05 23:08:08', NULL),
(2, NULL, 'REQ-2026-000002', NULL, 1, NULL, 0, 'released', 'normal', 100.00, '2026-10-06', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'supplies_inventory_release', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-06T07:09:40+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"released\",\"timestamp\":\"2026-10-06T07:09:56+00:00\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"},{\"stage\":\"Walk-in Approval Document Verification\",\"status\":\"verified\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"notes\":null,\"timestamp\":\"2026-10-06T07:09:45+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Almond Gugulan', '09500427138', 0, 'Good to go', 'Logistics', 'Pcs', 'Main', 'Needed', 'Almond Gugulan', '[{\"qty\":10,\"quantity\":10,\"unit\":\"unit\",\"item\":\"Ballpen\",\"particular\":\"Ballpen\",\"description\":\"Pen\",\"remarks\":null,\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":1,\"workflow_destination\":\"supplies_inventory_release\",\"procurement_required\":false,\"available_quantity\":495,\"availability_status\":\"Available\",\"unit_price\":10,\"unitPrice\":10,\"amount\":100,\"estimated_cost\":100,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-05 23:09:56', 'RR-2026-000002', 'release-receipts/receipt-2.html', '2026-10-05 23:09:57', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-05 23:09:40', '2026-10-05 23:09:57', 'walk-in-approval-documents/wYihOzMrykWMfkuST5zZQxD4B5BH9XegWFLrDuxr.jpg', 'verified', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-05 23:09:45', NULL),
(3, NULL, 'PR-2026-LS-000003', NULL, 1, 1, 1, 'cancelled', 'urgent', 160.00, NULL, NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'purchase_workflow', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":null,\"timestamp\":\"2026-10-06T08:23:10+00:00\",\"note\":\"Automatically generated from a low-stock alert.\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"President\\/CEO\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Property Custodian\",\"status\":\"pending\",\"timestamp\":null}]', NULL, NULL, 'cancelled', 'purchase_order', 0, NULL, NULL, NULL, 0, NULL, 'Logistics', 'pieces', NULL, 'Automatic replenishment: Ballpen reached its minimum stock level.', 'PCMS Low-Stock Monitor', '[{\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":1,\"source_ref\":\"SUP-2026-000001\",\"item\":\"Ballpen\",\"particular\":\"Ballpen\",\"qty\":16,\"quantity\":16,\"unit\":\"pieces\",\"unit_price\":10,\"amount\":160,\"remarks\":\"Auto-generated at 485 pieces; minimum stock is 500.\"}]', NULL, NULL, NULL, NULL, NULL, 'Automatically cancelled because the supply was restocked above its minimum level.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-06 00:23:10', '2026-10-06 00:24:02', NULL, 'not_required', NULL, NULL, NULL),
(4, NULL, 'REQ-2026-000004', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 2, NULL, 0, 'released', 'normal', 20.00, '2026-10-08', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'supplies_inventory_release', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-08T13:20:11+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"released\",\"timestamp\":\"2026-10-08T14:15:32+00:00\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"},{\"stage\":\"Walk-in Approval Document Verification\",\"status\":\"verified\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"notes\":null,\"timestamp\":\"2026-10-08T14:15:26+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 1, 'Ready to release', 'Information  Technology', NULL, 'MV', 'Need for printing documents', NULL, '[{\"qty\":2,\"quantity\":2,\"unit\":\"ream\",\"item\":\"Hard Copy bond paper\",\"particular\":\"Hard Copy bond paper\",\"description\":\"Paper for printer\",\"remarks\":null,\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":2,\"workflow_destination\":\"supplies_inventory_release\",\"procurement_required\":false,\"available_quantity\":500,\"availability_status\":\"Available\",\"unit_price\":10,\"unitPrice\":10,\"amount\":20,\"estimated_cost\":20,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 06:15:32', 'RR-2026-000003', 'release-receipts/receipt-4.html', '2026-10-08 06:15:33', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-08 05:20:11', '2026-10-08 06:15:33', 'walk-in-approval-documents/WtuYn9iy5irKRg4ji4FEGUaivZOdr3HGE1oLvCfX.jpg', 'verified', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 06:15:26', NULL),
(5, NULL, 'REQ-2026-000005', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 2, NULL, 0, 'released', 'normal', 127500.00, '2026-10-08', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'asset_assignment', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-08T13:29:36+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Asset Assignment\",\"status\":\"released\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"assignment_id\":4,\"assignment_ids\":[4,5,6],\"timestamp\":\"2026-10-08T15:13:19+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 1, 'Good to go', 'Information  Technology', NULL, 'MV', 'For Room 210 replacement for broken pc', 'Ronalyn S Paragas', '[{\"qty\":3,\"quantity\":3,\"unit\":\"unit\",\"item\":\"Dell OptiPlex 7010 Desktop Computer\",\"particular\":\"Dell OptiPlex 7010 Desktop Computer\",\"description\":\"Desktop computer assigned to the Information Technology\",\"remarks\":null,\"type\":\"asset\",\"source_type\":\"asset\",\"source_id\":4,\"workflow_destination\":\"asset_assignment\",\"procurement_required\":false,\"available_quantity\":10,\"availability_status\":\"Available\",\"unit_price\":42500,\"unitPrice\":42500,\"amount\":127500,\"estimated_cost\":127500,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 07:13:19', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-08 05:29:36', '2026-10-08 07:13:19', 'walk-in-approval-documents/b7waJANAI1L9MVujWzsOJ0EkCAAgWkrjFjwRcin2.jpg', 'pending_verification', NULL, NULL, NULL),
(6, NULL, 'REQ-2026-000006', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 2, NULL, 0, 'released', 'normal', 20.00, '2026-10-08', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'supplies_inventory_release', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-08T14:13:52+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"released\",\"timestamp\":\"2026-10-08T14:15:39+00:00\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"},{\"stage\":\"Walk-in Approval Document Verification\",\"status\":\"verified\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"notes\":null,\"timestamp\":\"2026-10-08T14:15:20+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 1, 'G', 'Information  Technology', NULL, 'MV', 'Need', 'Ronalyn S Paragas', '[{\"qty\":2,\"quantity\":2,\"unit\":\"ream\",\"item\":\"Hard Copy bond paper\",\"particular\":\"Hard Copy bond paper\",\"description\":\"Paper for printer\",\"remarks\":null,\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":2,\"workflow_destination\":\"supplies_inventory_release\",\"procurement_required\":false,\"available_quantity\":500,\"availability_status\":\"Available\",\"unit_price\":10,\"unitPrice\":10,\"amount\":20,\"estimated_cost\":20,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 06:15:39', 'RR-2026-000004', 'release-receipts/receipt-6.html', '2026-10-08 06:15:40', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-08 06:13:52', '2026-10-08 06:15:40', 'walk-in-approval-documents/NfF4sE4bbRpaEq8OSTa2ukNvgZEOT1HERuz2hxT0.jpg', 'verified', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 06:15:20', NULL),
(7, NULL, 'REQ-2026-000007', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 2, NULL, 0, 'released', 'normal', 30.00, '2026-10-08', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'supplies_inventory_release', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-08T14:14:32+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"released\",\"timestamp\":\"2026-10-08T14:15:46+00:00\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"},{\"stage\":\"Walk-in Approval Document Verification\",\"status\":\"verified\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"notes\":null,\"timestamp\":\"2026-10-08T14:15:16+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 1, 'G', 'Information  Technology', NULL, 'MV', 'Need', 'Ronalyn S Paragas', '[{\"qty\":3,\"quantity\":3,\"unit\":\"ream\",\"item\":\"Hard Copy bond paper\",\"particular\":\"Hard Copy bond paper\",\"description\":\"Paper for printer\",\"remarks\":null,\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":2,\"workflow_destination\":\"supplies_inventory_release\",\"procurement_required\":false,\"available_quantity\":500,\"availability_status\":\"Available\",\"unit_price\":10,\"unitPrice\":10,\"amount\":30,\"estimated_cost\":30,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 06:15:46', 'RR-2026-000005', 'release-receipts/receipt-7.html', '2026-10-08 06:15:47', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-08 06:14:32', '2026-10-08 06:15:47', 'walk-in-approval-documents/ZOZTkMzHB0hThYxS0HEorL6HqHJYh6dgCB5mrTWO.jpg', 'verified', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 06:15:16', NULL),
(8, NULL, 'REQ-2026-000008', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 2, NULL, 0, 'released', 'normal', 200.00, '2026-10-08', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'supplies_inventory_release', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-08T14:14:57+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"released\",\"timestamp\":\"2026-10-08T14:31:35+00:00\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"},{\"stage\":\"Walk-in Approval Document Verification\",\"status\":\"verified\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"notes\":null,\"timestamp\":\"2026-10-08T14:15:57+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 1, 'g', 'Information  Technology', NULL, 'MV', 'Need', 'Ronalyn S Paragas', '[{\"qty\":20,\"quantity\":20,\"unit\":\"ream\",\"item\":\"Hard Copy bond paper\",\"particular\":\"Hard Copy bond paper\",\"description\":\"Paper for printer\",\"remarks\":null,\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":2,\"workflow_destination\":\"supplies_inventory_release\",\"procurement_required\":false,\"available_quantity\":500,\"availability_status\":\"Available\",\"unit_price\":10,\"unitPrice\":10,\"amount\":200,\"estimated_cost\":200,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 06:31:35', 'RR-2026-000006', 'release-receipts/receipt-8.html', '2026-10-08 06:31:36', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-08 06:14:57', '2026-10-08 06:31:36', 'walk-in-approval-documents/orgPrUyOQJEmEFb9QfnQNOjUrHjePh3FGT1DvjPm.jpg', 'verified', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 06:15:57', NULL),
(9, NULL, 'REQ-2026-000009', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 2, NULL, 0, 'ppmo_staff', 'normal', 300.00, '2026-10-08', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'supplies_inventory_release', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-08T14:31:24+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"pending\",\"timestamp\":null}]', NULL, NULL, 'approved', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 1, 'g', 'Information  Technology', NULL, 'MV', 'Need', 'Ronalyn S Paragas', '[{\"qty\":30,\"quantity\":30,\"unit\":\"ream\",\"item\":\"Hard Copy bond paper\",\"particular\":\"Hard Copy bond paper\",\"description\":\"Paper for printer\",\"remarks\":null,\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":2,\"workflow_destination\":\"supplies_inventory_release\",\"procurement_required\":false,\"available_quantity\":493,\"availability_status\":\"Available\",\"unit_price\":10,\"unitPrice\":10,\"amount\":300,\"estimated_cost\":300,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-08 06:31:24', '2026-10-08 06:31:24', 'walk-in-approval-documents/RLVX7DXqQvZ13cwcWkj14LlR2sKiafIpltyDAYVW.jpg', 'pending_verification', NULL, NULL, NULL),
(10, NULL, 'REQ-2026-000010', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 2, NULL, 0, 'released', 'normal', 127500.00, '2026-10-08', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'asset_assignment', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-08T14:40:05+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Asset Assignment\",\"status\":\"released\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"assignment_id\":1,\"assignment_ids\":[1,2,3],\"timestamp\":\"2026-10-08T15:05:02+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 1, 'G', 'Information  Technology', NULL, 'MV', 'Need', 'Ronalyn S Paragas', '[{\"qty\":3,\"quantity\":3,\"unit\":\"unit\",\"item\":\"Dell OptiPlex 7010 Desktop Computer\",\"particular\":\"Dell OptiPlex 7010 Desktop Computer\",\"description\":\"Desktop computer assigned to the Information Technology\",\"remarks\":null,\"type\":\"asset\",\"source_type\":\"asset\",\"source_id\":4,\"workflow_destination\":\"asset_assignment\",\"procurement_required\":false,\"available_quantity\":10,\"availability_status\":\"Available\",\"unit_price\":42500,\"unitPrice\":42500,\"amount\":127500,\"estimated_cost\":127500,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 07:05:02', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-08 06:40:05', '2026-10-08 07:05:02', 'walk-in-approval-documents/oXdUkVJSOya6SpR9WNDL0QbzARhxpkviXQo1aiOw.jpg', 'pending_verification', NULL, NULL, NULL),
(11, NULL, 'REQ-2026-000011', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 2, NULL, 0, 'released', 'normal', 100.00, '2026-10-10', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'supplies_inventory_release', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-09T16:02:54+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"released\",\"timestamp\":\"2026-10-09T16:03:18+00:00\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"},{\"stage\":\"Walk-in Approval Document Verification\",\"status\":\"verified\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"notes\":null,\"timestamp\":\"2026-10-09T16:03:12+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 1, 'g', 'Information  Technology', NULL, 'MV', 'Need', NULL, '[{\"qty\":10,\"quantity\":10,\"unit\":\"unit\",\"item\":\"Ballpen\",\"particular\":\"Ballpen\",\"description\":\"Pen\",\"remarks\":null,\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":1,\"workflow_destination\":\"supplies_inventory_release\",\"procurement_required\":false,\"available_quantity\":505,\"availability_status\":\"Available\",\"unit_price\":10,\"unitPrice\":10,\"amount\":100,\"estimated_cost\":100,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-09 08:03:18', 'RR-2026-000007', 'release-receipts/receipt-11.html', '2026-10-09 08:03:19', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-09 08:02:54', '2026-10-09 08:03:19', 'walk-in-approval-documents/vB3Ngh61mV25QqfDyeWfu63yHUgmowRYhaF1GY72.jpg', 'verified', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-09 08:03:12', NULL),
(12, NULL, 'PR-2026-LS-000012', NULL, 1, 1, 1, 'department_head', 'urgent', 60.00, NULL, NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'purchase_workflow', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":null,\"timestamp\":\"2026-10-09T16:03:18+00:00\",\"note\":\"Automatically generated from a low-stock alert.\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"President\\/CEO\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Property Custodian\",\"status\":\"pending\",\"timestamp\":null}]', NULL, NULL, 'pending', 'purchase_order', 0, NULL, NULL, NULL, 0, NULL, 'Logistics', 'pieces', NULL, 'Automatic replenishment: Ballpen reached its minimum stock level.', 'PCMS Low-Stock Monitor', '[{\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":1,\"source_ref\":\"SUP-2026-000001\",\"item\":\"Ballpen\",\"particular\":\"Ballpen\",\"qty\":6,\"quantity\":6,\"unit\":\"pieces\",\"unit_price\":10,\"amount\":60,\"remarks\":\"Auto-generated at 495 pieces; minimum stock is 500.\"}]', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-09 08:03:18', '2026-10-09 08:03:18', NULL, 'not_required', NULL, NULL, NULL),
(13, NULL, 'REQ-2026-000013', '80e15bba-5e4d-4fc6-b940-a9e57c836527', 2, NULL, 0, 'released', 'normal', 100.00, '2026-10-10', NULL, NULL, NULL, 'pending', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, NULL, 'supplies_inventory_release', '[{\"stage\":\"Submitted\",\"status\":\"submitted\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"timestamp\":\"2026-10-09T16:05:08+00:00\"},{\"stage\":\"Department Head\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Recommending Approver\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"OIC\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"PPMO Staff \\u2014 Processing \\/ Release\",\"status\":\"pending\",\"timestamp\":null},{\"stage\":\"Released\",\"status\":\"released\",\"timestamp\":\"2026-10-09T16:05:57+00:00\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\"},{\"stage\":\"Walk-in Approval Document Verification\",\"status\":\"verified\",\"performed_by\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"notes\":null,\"timestamp\":\"2026-10-09T16:05:25+00:00\"}]', NULL, NULL, 'released', 'request', 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, 1, 'g', 'Information  Technology', NULL, 'MV', 'Need', NULL, '[{\"qty\":10,\"quantity\":10,\"unit\":\"unit\",\"item\":\"Ballpen\",\"particular\":\"Ballpen\",\"description\":\"Pen\",\"remarks\":null,\"type\":\"supply\",\"source_type\":\"supply\",\"source_id\":1,\"workflow_destination\":\"supplies_inventory_release\",\"procurement_required\":false,\"available_quantity\":495,\"availability_status\":\"Low Stock\",\"unit_price\":10,\"unitPrice\":10,\"amount\":100,\"estimated_cost\":100,\"preferred_custodian\":null,\"expected_usage\":null,\"location\":null,\"expected_return_date\":null}]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-09 08:05:57', 'RR-2026-000008', 'release-receipts/receipt-13.html', '2026-10-09 08:05:57', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-10-09 08:05:08', '2026-10-09 08:05:57', 'walk-in-approval-documents/XqbSy8w41CxWG7erUS0mIarBmHIbDAG2iMT6v8xB.jpg', 'verified', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-09 08:05:25', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `return_records`
--

CREATE TABLE `return_records` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `assignment_id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED NOT NULL,
  `returned_by` char(36) DEFAULT NULL,
  `condition_after` varchar(40) NOT NULL,
  `inspection_notes` text DEFAULT NULL,
  `status` varchar(40) NOT NULL DEFAULT 'completed',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` varchar(255) DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `stock_movements`
--

CREATE TABLE `stock_movements` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `supply_id` bigint(20) UNSIGNED DEFAULT NULL,
  `movement_type` varchar(40) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `requested_by` char(36) DEFAULT NULL,
  `issued_by` char(36) DEFAULT NULL,
  `write_off_category` varchar(40) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `stock_movements`
--

INSERT INTO `stock_movements` (`id`, `supply_id`, `movement_type`, `quantity`, `department_id`, `requested_by`, `issued_by`, `write_off_category`, `notes`, `payload`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 'out', 5, 1, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'Released through REQ-2026-000001.', NULL, 'active', '2026-10-05 23:08:16', NULL),
(2, 1, 'out', 10, 1, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'Released through REQ-2026-000002.', NULL, 'active', '2026-10-05 23:09:56', NULL),
(3, 1, 'in', 20, 1, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, NULL, NULL, 'active', '2026-10-06 00:24:02', NULL),
(4, 2, 'out', 2, 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'Released through REQ-2026-000004.', NULL, 'active', '2026-10-08 06:15:32', NULL),
(5, 2, 'out', 2, 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'Released through REQ-2026-000006.', NULL, 'active', '2026-10-08 06:15:39', NULL),
(6, 2, 'out', 3, 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'Released through REQ-2026-000007.', NULL, 'active', '2026-10-08 06:15:46', NULL),
(7, 2, 'out', 20, 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'Released through REQ-2026-000008.', NULL, 'active', '2026-10-08 06:31:35', NULL),
(8, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{\"type\":\"asset_transfer\",\"transfer_id\":3,\"transfer_number\":\"TR-2026-000003\",\"asset_id\":4,\"quantity\":1,\"from_department_id\":2,\"to_department_id\":1}', 'completed', '2026-10-08 08:38:54', '2026-10-08 08:38:54'),
(9, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{\"type\":\"asset_transfer\",\"transfer_id\":4,\"transfer_number\":\"TR-2026-000004\",\"asset_id\":4,\"quantity\":1,\"from_department_id\":1,\"to_department_id\":2}', 'completed', '2026-10-08 08:48:13', '2026-10-08 08:48:13'),
(10, 1, 'out', 10, 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'Released through REQ-2026-000011.', NULL, 'active', '2026-10-09 08:03:18', NULL),
(11, 1, 'out', 10, 2, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'Released through REQ-2026-000013.', NULL, 'active', '2026-10-09 08:05:57', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `suppliers`
--

CREATE TABLE `suppliers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(180) NOT NULL,
  `contact_person` varchar(120) DEFAULT NULL,
  `email` varchar(160) DEFAULT NULL,
  `phone` varchar(80) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `supplies`
--

CREATE TABLE `supplies` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `sku` varchar(40) DEFAULT NULL,
  `name` varchar(160) DEFAULT NULL,
  `unit` varchar(40) NOT NULL DEFAULT 'pieces',
  `category` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `minimum_stock` int(11) NOT NULL DEFAULT 0,
  `unit_price` decimal(14,2) NOT NULL DEFAULT 0.00,
  `expiration_date` date DEFAULT NULL,
  `supplier_id` bigint(20) UNSIGNED DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `status` varchar(40) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `supplies`
--

INSERT INTO `supplies` (`id`, `sku`, `name`, `unit`, `category`, `description`, `stock`, `minimum_stock`, `unit_price`, `expiration_date`, `supplier_id`, `department_id`, `payload`, `status`, `created_at`, `updated_at`) VALUES
(1, 'SUP-2026-000001', 'Ballpen', 'pieces', 'Pen', 'Pen', 485, 500, 10.00, NULL, NULL, 1, NULL, 'active', '2026-10-05 23:05:22', '2026-10-09 08:05:57'),
(2, 'SUP-2026-000002', 'Hard Copy bond paper', 'reams', 'Paper', 'Paper for printer', 473, 20, 10.00, NULL, NULL, 2, NULL, 'active', '2026-10-08 04:45:15', '2026-10-08 06:31:35');

-- --------------------------------------------------------

--
-- Table structure for table `system_settings`
--

CREATE TABLE `system_settings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `key` varchar(100) NOT NULL,
  `value` text DEFAULT NULL,
  `updated_by` char(36) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `transfer_history`
--

CREATE TABLE `transfer_history` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `transfer_id` bigint(20) UNSIGNED DEFAULT NULL,
  `asset_id` bigint(20) UNSIGNED DEFAULT NULL,
  `transfer_number` varchar(40) DEFAULT NULL,
  `event_type` varchar(60) NOT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`payload`)),
  `performed_by` char(36) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `transfer_history`
--

INSERT INTO `transfer_history` (`id`, `transfer_id`, `asset_id`, `transfer_number`, `event_type`, `payload`, `performed_by`, `created_at`, `updated_at`) VALUES
(1, 1, 4, 'TR-2026-000001', 'department_approved', '[]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:09:14', '2026-10-08 08:09:14'),
(2, 1, 4, 'TR-2026-000001', 'ready_for_transfer', '[]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:09:22', '2026-10-08 08:09:22'),
(3, 2, 4, 'TR-2026-000002', 'department_approved', '[]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:22:30', '2026-10-08 08:22:30'),
(4, 2, 4, 'TR-2026-000002', 'ready_for_transfer', '{\"notes\":\"Good to go\"}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:30:20', '2026-10-08 08:30:20'),
(5, 3, 4, 'TR-2026-000003', 'transfer_requested', '[]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:38:04', '2026-10-08 08:38:04'),
(6, 3, 4, 'TR-2026-000003', 'department_approved', '{\"notes\":\"Good to go\",\"to_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\"}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:38:26', '2026-10-08 08:38:26'),
(7, 3, 4, 'TR-2026-000003', 'ready_for_transfer', '{\"notes\":\"G\",\"to_custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\"}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:38:38', '2026-10-08 08:38:38'),
(8, 3, 4, 'TR-2026-000003', 'transfer_completed', '{\"previous\":{\"department_id\":2,\"custodian_id\":\"f74e13ba-0ecc-4ac1-bb73-904729cdec4a\",\"current_holder_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\",\"quantity\":10},\"actual_quantity\":1}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:38:54', '2026-10-08 08:38:54'),
(9, 2, 4, 'TR-2026-000002', 'rejected', '{\"reason\":\"g\"}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:44:29', '2026-10-08 08:44:29'),
(10, 1, 4, 'TR-2026-000001', 'rejected', '{\"reason\":\"g\"}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:44:36', '2026-10-08 08:44:36'),
(11, 4, 4, 'TR-2026-000004', 'transfer_requested', '[]', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:47:10', '2026-10-08 08:47:10'),
(12, 4, 4, 'TR-2026-000004', 'department_approved', '{\"notes\":\"Need\",\"to_custodian_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\"}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:47:27', '2026-10-08 08:47:27'),
(13, 4, 4, 'TR-2026-000004', 'ready_for_transfer', '{\"notes\":null,\"to_custodian_id\":\"80e15bba-5e4d-4fc6-b940-a9e57c836527\"}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:47:54', '2026-10-08 08:47:54'),
(14, 4, 4, 'TR-2026-000004', 'transfer_completed', '{\"previous\":{\"department_id\":1,\"custodian_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"current_holder_id\":\"ab24f4b6-baf7-420c-ac56-136608a8483b\",\"quantity\":10},\"actual_quantity\":1}', 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', '2026-10-08 08:48:13', '2026-10-08 08:48:13');

-- --------------------------------------------------------

--
-- Table structure for table `transfer_notifications`
--

CREATE TABLE `transfer_notifications` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `transfer_id` bigint(20) UNSIGNED DEFAULT NULL,
  `anomaly_alert_id` bigint(20) UNSIGNED DEFAULT NULL,
  `recipient_id` char(36) DEFAULT NULL,
  `recipient_role` varchar(80) DEFAULT NULL,
  `type` varchar(60) NOT NULL,
  `title` varchar(180) NOT NULL,
  `message` text DEFAULT NULL,
  `navigation_target` varchar(255) DEFAULT NULL,
  `read_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `transfer_notifications`
--

INSERT INTO `transfer_notifications` (`id`, `transfer_id`, `anomaly_alert_id`, `recipient_id`, `recipient_role`, `type`, `title`, `message`, `navigation_target`, `read_at`, `created_at`, `updated_at`) VALUES
(1, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000001 has an uploaded approved form that needs manual verification.', NULL, '2026-10-05 23:07:50', '2026-10-05 23:07:27', '2026-10-05 23:07:27'),
(2, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'supply_released', 'Supply released', 'Ballpen (5 unit(s)) released for REQ-2026-000001.', NULL, '2026-10-07 00:16:27', '2026-10-05 23:08:16', '2026-10-05 23:08:16'),
(3, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000002 has an uploaded approved form that needs manual verification.', NULL, '2026-10-07 00:16:27', '2026-10-05 23:09:40', '2026-10-05 23:09:40'),
(4, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'supply_released', 'Supply released', 'Ballpen (10 unit(s)) released for REQ-2026-000002.', NULL, '2026-10-07 00:16:27', '2026-10-05 23:09:56', '2026-10-05 23:09:56'),
(5, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'low_stock_requisition', 'Automatic Purchase Order Created', 'Ballpen is below minimum stock. Automatic replenishment request PR-2026-LS-000003 is awaiting procurement processing.', '/ppmo/purchases', '2026-10-07 00:16:27', '2026-10-06 00:23:10', '2026-10-06 00:23:10'),
(6, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000004 has an uploaded approved form that needs manual verification.', NULL, NULL, '2026-10-08 05:20:11', '2026-10-08 05:20:11'),
(7, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000005 has an uploaded approved form that needs manual verification.', NULL, NULL, '2026-10-08 05:29:36', '2026-10-08 05:29:36'),
(8, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000006 has an uploaded approved form that needs manual verification.', NULL, NULL, '2026-10-08 06:13:52', '2026-10-08 06:13:52'),
(9, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000007 has an uploaded approved form that needs manual verification.', NULL, NULL, '2026-10-08 06:14:32', '2026-10-08 06:14:32'),
(10, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000008 has an uploaded approved form that needs manual verification.', NULL, NULL, '2026-10-08 06:14:57', '2026-10-08 06:14:57'),
(11, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'supply_released', 'Supply released', 'Hard Copy bond paper (2 unit(s)) released for REQ-2026-000004.', NULL, NULL, '2026-10-08 06:15:32', '2026-10-08 06:15:32'),
(12, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'supply_released', 'Supply released', 'Hard Copy bond paper (2 unit(s)) released for REQ-2026-000004.', NULL, NULL, '2026-10-08 06:15:32', '2026-10-08 06:15:32'),
(13, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'request_released', 'Item Released', 'Your requested item from REQ-2026-000004 has been released.', NULL, NULL, '2026-10-08 06:15:33', '2026-10-08 06:15:33'),
(14, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'supply_released', 'Supply released', 'Hard Copy bond paper (2 unit(s)) released for REQ-2026-000006.', NULL, NULL, '2026-10-08 06:15:39', '2026-10-08 06:15:39'),
(15, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'supply_released', 'Supply released', 'Hard Copy bond paper (2 unit(s)) released for REQ-2026-000006.', NULL, NULL, '2026-10-08 06:15:39', '2026-10-08 06:15:39'),
(16, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'request_released', 'Item Released', 'Your requested item from REQ-2026-000006 has been released.', NULL, NULL, '2026-10-08 06:15:40', '2026-10-08 06:15:40'),
(17, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'supply_released', 'Supply released', 'Hard Copy bond paper (3 unit(s)) released for REQ-2026-000007.', NULL, NULL, '2026-10-08 06:15:46', '2026-10-08 06:15:46'),
(18, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'supply_released', 'Supply released', 'Hard Copy bond paper (3 unit(s)) released for REQ-2026-000007.', NULL, NULL, '2026-10-08 06:15:46', '2026-10-08 06:15:46'),
(19, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'request_released', 'Item Released', 'Your requested item from REQ-2026-000007 has been released.', NULL, NULL, '2026-10-08 06:15:47', '2026-10-08 06:15:47'),
(20, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000009 has an uploaded approved form that needs manual verification.', NULL, NULL, '2026-10-08 06:31:24', '2026-10-08 06:31:24'),
(21, NULL, 2, '502b863a-bcb7-11f1-a6cd-00e0202394ea', 'System Administrator', 'anomaly', 'AI Anomaly Alert', 'Unusual supply usage detected for Hard Copy bond paper in Information  Technology.', 'inventory-monitoring:2', NULL, '2026-10-08 06:31:35', '2026-10-08 06:31:35'),
(22, NULL, 2, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'anomaly', 'AI Anomaly Alert', 'Unusual supply usage detected for Hard Copy bond paper in Information  Technology.', 'inventory-monitoring:2', NULL, '2026-10-08 06:31:35', '2026-10-08 06:31:35'),
(23, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'supply_released', 'Supply released', 'Hard Copy bond paper (20 unit(s)) released for REQ-2026-000008.', NULL, NULL, '2026-10-08 06:31:35', '2026-10-08 06:31:35'),
(24, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'supply_released', 'Supply released', 'Hard Copy bond paper (20 unit(s)) released for REQ-2026-000008.', NULL, NULL, '2026-10-08 06:31:35', '2026-10-08 06:31:35'),
(25, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'request_released', 'Item Released', 'Your requested item from REQ-2026-000008 has been released.', NULL, NULL, '2026-10-08 06:31:36', '2026-10-08 06:31:36'),
(26, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000010 has an uploaded approved form that needs manual verification.', NULL, NULL, '2026-10-08 06:40:05', '2026-10-08 06:40:05'),
(27, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'asset_assignment_completed', 'Asset Assignment Completed', 'Your asset request REQ-2026-000010 has been assigned.', NULL, NULL, '2026-10-08 07:05:02', '2026-10-08 07:05:02'),
(28, NULL, 3, '502b863a-bcb7-11f1-a6cd-00e0202394ea', 'System Administrator', 'anomaly', 'Untracked Transfer Detected', 'Dell OptiPlex 7010 Desktop Computer was found in another department.', 'inventory-monitoring:3', NULL, '2026-10-08 07:10:50', '2026-10-08 07:10:50'),
(29, NULL, 3, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'anomaly', 'Untracked Transfer Detected', 'Dell OptiPlex 7010 Desktop Computer was found in another department.', 'inventory-monitoring:3', NULL, '2026-10-08 07:10:50', '2026-10-08 07:10:50'),
(30, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'asset_assignment_completed', 'Asset Assignment Completed', 'Your asset request REQ-2026-000005 has been assigned.', NULL, NULL, '2026-10-08 07:13:19', '2026-10-08 07:13:19'),
(31, 1, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Requester', 'approved', 'Transfer approved', 'TR-2026-000001 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:09:22', '2026-10-08 08:09:22'),
(32, 2, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Requester', 'approved', 'Transfer approved', 'TR-2026-000002 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:30:20', '2026-10-08 08:30:20'),
(33, 3, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'pending_approval', 'Transfer pending approval', 'TR-2026-000003 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:38:04', '2026-10-08 08:38:04'),
(34, 3, NULL, '502b863a-bcb7-11f1-a6cd-00e0202394ea', 'System Administrator', 'pending_approval', 'Transfer pending approval', 'TR-2026-000003 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:38:04', '2026-10-08 08:38:04'),
(35, 3, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Requester', 'approved', 'Transfer approved', 'TR-2026-000003 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:38:38', '2026-10-08 08:38:38'),
(36, 3, NULL, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'Receiving Custodian', 'approved', 'Transfer approved', 'TR-2026-000003 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:38:38', '2026-10-08 08:38:38'),
(37, 3, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Current Custodian', 'approved', 'Transfer approved', 'TR-2026-000003 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:38:38', '2026-10-08 08:38:38'),
(38, 3, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Requester', 'transfer_completed', 'Transfer completed', 'TR-2026-000003 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:38:54', '2026-10-08 08:38:54'),
(39, 3, NULL, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'Receiving Custodian', 'transfer_completed', 'Transfer completed', 'TR-2026-000003 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:38:54', '2026-10-08 08:38:54'),
(40, 3, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Current Custodian', 'transfer_completed', 'Transfer completed', 'TR-2026-000003 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:38:54', '2026-10-08 08:38:54'),
(41, 2, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Requester', 'rejected', 'Transfer rejected', 'TR-2026-000002 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:44:29', '2026-10-08 08:44:29'),
(42, 1, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Requester', 'rejected', 'Transfer rejected', 'TR-2026-000001 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:44:36', '2026-10-08 08:44:36'),
(43, 4, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'pending_approval', 'Transfer pending approval', 'TR-2026-000004 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:47:10', '2026-10-08 08:47:10'),
(44, 4, NULL, '502b863a-bcb7-11f1-a6cd-00e0202394ea', 'System Administrator', 'pending_approval', 'Transfer pending approval', 'TR-2026-000004 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:47:10', '2026-10-08 08:47:10'),
(45, 4, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Requester', 'approved', 'Transfer approved', 'TR-2026-000004 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:47:54', '2026-10-08 08:47:54'),
(46, 4, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Receiving Custodian', 'approved', 'Transfer approved', 'TR-2026-000004 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:47:54', '2026-10-08 08:47:54'),
(47, 4, NULL, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'Current Custodian', 'approved', 'Transfer approved', 'TR-2026-000004 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:47:54', '2026-10-08 08:47:54'),
(48, 4, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'Requester', 'transfer_completed', 'Transfer completed', 'TR-2026-000004 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:48:13', '2026-10-08 08:48:13'),
(49, 4, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Receiving Custodian', 'transfer_completed', 'Transfer completed', 'TR-2026-000004 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:48:13', '2026-10-08 08:48:13'),
(50, 4, NULL, 'ab24f4b6-baf7-420c-ac56-136608a8483b', 'Current Custodian', 'transfer_completed', 'Transfer completed', 'TR-2026-000004 for Dell OptiPlex 7010 Desktop Computer.', NULL, NULL, '2026-10-08 08:48:13', '2026-10-08 08:48:13'),
(51, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000011 has an uploaded approved form that needs manual verification.', NULL, NULL, '2026-10-09 08:02:54', '2026-10-09 08:02:54'),
(52, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'low_stock_requisition', 'Automatic Purchase Order Created', 'Ballpen is below minimum stock. Automatic replenishment request PR-2026-LS-000012 is awaiting procurement processing.', '/ppmo/purchases', NULL, '2026-10-09 08:03:18', '2026-10-09 08:03:18'),
(53, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'supply_released', 'Supply released', 'Ballpen (10 unit(s)) released for REQ-2026-000011.', NULL, NULL, '2026-10-09 08:03:18', '2026-10-09 08:03:18'),
(54, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'supply_released', 'Supply released', 'Ballpen (10 unit(s)) released for REQ-2026-000011.', NULL, NULL, '2026-10-09 08:03:18', '2026-10-09 08:03:18'),
(55, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'request_released', 'Item Released', 'Your requested item from REQ-2026-000011 has been released.', NULL, NULL, '2026-10-09 08:03:19', '2026-10-09 08:03:19'),
(56, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'request_submitted', 'Walk-in Approval Needs Verification', 'Walk-in request REQ-2026-000013 has an uploaded approved form that needs manual verification.', NULL, NULL, '2026-10-09 08:05:08', '2026-10-09 08:05:08'),
(57, NULL, 4, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'anomaly', 'Release blocked by supply anomaly', 'Ballpen is below minimum stock (495/500)', 'inventory-monitoring:4', NULL, '2026-10-09 08:05:30', '2026-10-09 08:05:30'),
(58, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'supply_released', 'Supply released', 'Ballpen (10 unit(s)) released for REQ-2026-000013.', NULL, NULL, '2026-10-09 08:05:57', '2026-10-09 08:05:57'),
(59, NULL, NULL, 'f74e13ba-0ecc-4ac1-bb73-904729cdec4a', 'PPMO Staff', 'supply_released', 'Supply released', 'Ballpen (10 unit(s)) released for REQ-2026-000013.', NULL, NULL, '2026-10-09 08:05:57', '2026-10-09 08:05:57'),
(60, NULL, NULL, '80e15bba-5e4d-4fc6-b940-a9e57c836527', 'Requester', 'request_released', 'Item Released', 'Your requested item from REQ-2026-000013 has been released.', NULL, NULL, '2026-10-09 08:05:57', '2026-10-09 08:05:57');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` char(36) NOT NULL,
  `employee_id` varchar(255) DEFAULT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `middle_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) DEFAULT NULL,
  `role` varchar(255) NOT NULL DEFAULT 'Department User',
  `department` varchar(255) DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'active',
  `failed_login_attempts` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `locked_until` timestamp NULL DEFAULT NULL,
  `last_failed_login_at` timestamp NULL DEFAULT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `employee_id`, `first_name`, `middle_name`, `last_name`, `full_name`, `email`, `password_hash`, `role`, `department`, `status`, `failed_login_attempts`, `locked_until`, `last_failed_login_at`, `remember_token`, `created_at`, `updated_at`) VALUES
('502b863a-bcb7-11f1-a6cd-00e0202394ea', NULL, 'System', NULL, 'Administrator', 'System Administrator', 'jimuelparagas@gmail.com', '$2y$12$BhWulEsq3wz./9aIjWpOoOQWEN3fpwVcXTrXS0Qhdqn/QS6uUM6mq', 'System Administrator', 'Administration', 'active', 0, NULL, '2026-10-09 09:27:40', NULL, '2026-09-30 10:11:32', '2026-10-09 09:27:45'),
('80e15bba-5e4d-4fc6-b940-a9e57c836527', NULL, 'Ronalyn', 'S', 'Paragas', 'Ronalyn S Paragas', 'quingquingronalyn504@gmail.com', '$2y$12$p0dJ4uq/LIveNeI9TK7HJ.gwW5HfHgr83pTIa6wl6AVKie8Rr2a/a', 'Requester', 'Information  Technology', 'active', 1, NULL, '2026-10-09 07:14:18', NULL, '2026-10-07 02:06:30', '2026-10-09 07:14:18'),
('ab24f4b6-baf7-420c-ac56-136608a8483b', NULL, 'Ronalyn', 'S', 'Me', 'Ronalyn S Me', 'quingquingronalyn15@gmail.com', '$2y$12$.uiEIPbSzmvFdcjeeCTgWOc2W9F5DdnWGR39HwRl0PvFk0WzNJU82', 'Requester', 'Logistics', 'active', 0, NULL, NULL, NULL, '2026-10-08 07:57:57', '2026-10-08 07:57:57'),
('f74e13ba-0ecc-4ac1-bb73-904729cdec4a', NULL, 'Ronalyn', 'A', 'Quingquing', 'Ronalyn A Quingquing', 'quingquingronalyn717@gmail.com', '$2y$12$TyZhMaT014ORKS0wb7/WduiyGgWDQA8hqjr38MWYvfOvCPxzx5pB6', 'PPMO Staff', NULL, 'active', 0, NULL, NULL, NULL, '2026-10-05 05:39:36', '2026-10-06 23:30:46');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `accountability_forms`
--
ALTER TABLE `accountability_forms`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `accountability_forms_form_number_unique` (`form_number`),
  ADD KEY `accountability_forms_assignment_id_foreign` (`assignment_id`);

--
-- Indexes for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `activity_logs_status_index` (`status`),
  ADD KEY `activity_logs_action_index` (`action`);

--
-- Indexes for table `anomaly_alerts`
--
ALTER TABLE `anomaly_alerts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `anomaly_alerts_status_index` (`status`),
  ADD KEY `anomaly_alerts_found_department_id_foreign` (`found_department_id`);

--
-- Indexes for table `assets`
--
ALTER TABLE `assets`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `assets_asset_id_unique` (`asset_id`),
  ADD UNIQUE KEY `assets_property_number_unique` (`property_number`),
  ADD KEY `assets_category_id_foreign` (`category_id`),
  ADD KEY `assets_department_id_foreign` (`department_id`),
  ADD KEY `assets_supplier_id_foreign` (`supplier_id`),
  ADD KEY `assets_condition_index` (`condition`),
  ADD KEY `assets_status_index` (`status`),
  ADD KEY `assets_purchase_request_id_foreign` (`purchase_request_id`);

--
-- Indexes for table `asset_assignments`
--
ALTER TABLE `asset_assignments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `asset_assignments_status_index` (`status`),
  ADD KEY `asset_assignments_asset_id_foreign` (`asset_id`),
  ADD KEY `asset_assignments_department_id_foreign` (`department_id`),
  ADD KEY `asset_assignments_asset_unit_id_foreign` (`asset_unit_id`),
  ADD KEY `asset_assignments_purchase_request_id_foreign` (`purchase_request_id`);

--
-- Indexes for table `asset_categories`
--
ALTER TABLE `asset_categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `asset_categories_code_unique` (`code`);

--
-- Indexes for table `asset_transfers`
--
ALTER TABLE `asset_transfers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `asset_transfers_transfer_number_unique` (`transfer_number`),
  ADD KEY `asset_transfers_status_index` (`status`),
  ADD KEY `asset_transfers_asset_id_foreign` (`asset_id`),
  ADD KEY `asset_transfers_from_department_id_foreign` (`from_department_id`),
  ADD KEY `asset_transfers_to_department_id_foreign` (`to_department_id`),
  ADD KEY `asset_transfers_asset_unit_id_foreign` (`asset_unit_id`);

--
-- Indexes for table `asset_units`
--
ALTER TABLE `asset_units`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `asset_units_unit_code_unique` (`unit_code`),
  ADD KEY `asset_units_asset_id_status_index` (`asset_id`,`status`),
  ADD KEY `asset_units_department_id_custodian_id_index` (`department_id`,`custodian_id`);

--
-- Indexes for table `asset_unit_movements`
--
ALTER TABLE `asset_unit_movements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `asset_unit_movements_from_department_id_foreign` (`from_department_id`),
  ADD KEY `asset_unit_movements_to_department_id_foreign` (`to_department_id`),
  ADD KEY `asset_unit_movements_asset_unit_id_movement_type_index` (`asset_unit_id`,`movement_type`),
  ADD KEY `asset_unit_movements_asset_id_created_at_index` (`asset_id`,`created_at`);

--
-- Indexes for table `assignment_history`
--
ALTER TABLE `assignment_history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `assignment_history_assignment_id_foreign` (`assignment_id`),
  ADD KEY `assignment_history_asset_id_foreign` (`asset_id`);

--
-- Indexes for table `assignment_notifications`
--
ALTER TABLE `assignment_notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `assignment_notifications_assignment_id_foreign` (`assignment_id`),
  ADD KEY `assignment_notifications_asset_id_foreign` (`asset_id`);

--
-- Indexes for table `audit_asset_counts`
--
ALTER TABLE `audit_asset_counts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `audit_asset_counts_audit_id_asset_id_unique` (`audit_id`,`asset_id`),
  ADD KEY `audit_asset_counts_asset_id_foreign` (`asset_id`);

--
-- Indexes for table `audit_scans`
--
ALTER TABLE `audit_scans`
  ADD PRIMARY KEY (`id`),
  ADD KEY `audit_scans_audit_id_foreign` (`audit_id`),
  ADD KEY `audit_scans_asset_id_foreign` (`asset_id`),
  ADD KEY `audit_scans_found_department_id_foreign` (`found_department_id`),
  ADD KEY `audit_scans_ocr_scan_id_foreign` (`ocr_scan_id`),
  ADD KEY `audit_scans_asset_unit_id_foreign` (`asset_unit_id`);

--
-- Indexes for table `audit_supply_counts`
--
ALTER TABLE `audit_supply_counts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `audit_supply_counts_audit_id_supply_id_unique` (`audit_id`,`supply_id`),
  ADD KEY `audit_supply_counts_supply_id_foreign` (`supply_id`);

--
-- Indexes for table `clearance_requests`
--
ALTER TABLE `clearance_requests`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `damage_reports`
--
ALTER TABLE `damage_reports`
  ADD PRIMARY KEY (`id`),
  ADD KEY `damage_reports_status_index` (`status`),
  ADD KEY `damage_reports_asset_id_foreign` (`asset_id`),
  ADD KEY `damage_reports_department_id_foreign` (`department_id`),
  ADD KEY `damage_reports_asset_unit_id_foreign` (`asset_unit_id`);

--
-- Indexes for table `deleted_user_histories`
--
ALTER TABLE `deleted_user_histories`
  ADD PRIMARY KEY (`id`),
  ADD KEY `deleted_user_histories_deleted_user_id_index` (`deleted_user_id`),
  ADD KEY `deleted_user_histories_email_index` (`email`),
  ADD KEY `deleted_user_histories_deleted_by_id_index` (`deleted_by_id`);

--
-- Indexes for table `departments`
--
ALTER TABLE `departments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `departments_code_unique` (`code`);

--
-- Indexes for table `gate_passes`
--
ALTER TABLE `gate_passes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `gate_passes_status_index` (`status`),
  ADD KEY `gate_passes_department_id_foreign` (`department_id`);

--
-- Indexes for table `maintenance_records`
--
ALTER TABLE `maintenance_records`
  ADD PRIMARY KEY (`id`),
  ADD KEY `maintenance_records_asset_id_foreign` (`asset_id`),
  ADD KEY `maintenance_records_asset_unit_id_foreign` (`asset_unit_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `ocr_scans`
--
ALTER TABLE `ocr_scans`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ocr_scans_status_index` (`status`),
  ADD KEY `ocr_scans_asset_id_foreign` (`asset_id`);

--
-- Indexes for table `otp_verifications`
--
ALTER TABLE `otp_verifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `otp_verifications_user_id_is_used_expires_at_index` (`user_id`,`is_used`,`expires_at`);

--
-- Indexes for table `physical_audits`
--
ALTER TABLE `physical_audits`
  ADD PRIMARY KEY (`id`),
  ADD KEY `physical_audits_status_index` (`status`),
  ADD KEY `physical_audits_department_id_foreign` (`department_id`);

--
-- Indexes for table `purchase_requests`
--
ALTER TABLE `purchase_requests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `purchase_requests_status_index` (`status`),
  ADD KEY `purchase_requests_replenishment_supply_id_foreign` (`replenishment_supply_id`),
  ADD KEY `purchase_requests_procurement_for_request_id_foreign` (`procurement_for_request_id`);

--
-- Indexes for table `return_records`
--
ALTER TABLE `return_records`
  ADD PRIMARY KEY (`id`),
  ADD KEY `return_records_assignment_id_foreign` (`assignment_id`),
  ADD KEY `return_records_asset_id_foreign` (`asset_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `stock_movements`
--
ALTER TABLE `stock_movements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `stock_movements_status_index` (`status`);

--
-- Indexes for table `suppliers`
--
ALTER TABLE `suppliers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `supplies`
--
ALTER TABLE `supplies`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `supplies_sku_unique` (`sku`),
  ADD KEY `supplies_status_index` (`status`),
  ADD KEY `supplies_supplier_id_foreign` (`supplier_id`),
  ADD KEY `supplies_department_id_foreign` (`department_id`);

--
-- Indexes for table `system_settings`
--
ALTER TABLE `system_settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `system_settings_key_unique` (`key`);

--
-- Indexes for table `transfer_history`
--
ALTER TABLE `transfer_history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `transfer_history_transfer_id_foreign` (`transfer_id`),
  ADD KEY `transfer_history_asset_id_foreign` (`asset_id`);

--
-- Indexes for table `transfer_notifications`
--
ALTER TABLE `transfer_notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `transfer_notifications_transfer_id_foreign` (`transfer_id`),
  ADD KEY `transfer_notifications_anomaly_alert_id_foreign` (`anomaly_alert_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD KEY `users_employee_id_index` (`employee_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `accountability_forms`
--
ALTER TABLE `accountability_forms`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `activity_logs`
--
ALTER TABLE `activity_logs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=147;

--
-- AUTO_INCREMENT for table `anomaly_alerts`
--
ALTER TABLE `anomaly_alerts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `assets`
--
ALTER TABLE `assets`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `asset_assignments`
--
ALTER TABLE `asset_assignments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `asset_categories`
--
ALTER TABLE `asset_categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `asset_transfers`
--
ALTER TABLE `asset_transfers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `asset_units`
--
ALTER TABLE `asset_units`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT for table `asset_unit_movements`
--
ALTER TABLE `asset_unit_movements`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `assignment_history`
--
ALTER TABLE `assignment_history`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `assignment_notifications`
--
ALTER TABLE `assignment_notifications`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `audit_asset_counts`
--
ALTER TABLE `audit_asset_counts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `audit_scans`
--
ALTER TABLE `audit_scans`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `audit_supply_counts`
--
ALTER TABLE `audit_supply_counts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `clearance_requests`
--
ALTER TABLE `clearance_requests`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `damage_reports`
--
ALTER TABLE `damage_reports`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `deleted_user_histories`
--
ALTER TABLE `deleted_user_histories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `departments`
--
ALTER TABLE `departments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `gate_passes`
--
ALTER TABLE `gate_passes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `maintenance_records`
--
ALTER TABLE `maintenance_records`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=66;

--
-- AUTO_INCREMENT for table `ocr_scans`
--
ALTER TABLE `ocr_scans`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `physical_audits`
--
ALTER TABLE `physical_audits`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `purchase_requests`
--
ALTER TABLE `purchase_requests`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `return_records`
--
ALTER TABLE `return_records`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `stock_movements`
--
ALTER TABLE `stock_movements`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `suppliers`
--
ALTER TABLE `suppliers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `supplies`
--
ALTER TABLE `supplies`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `system_settings`
--
ALTER TABLE `system_settings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `transfer_history`
--
ALTER TABLE `transfer_history`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `transfer_notifications`
--
ALTER TABLE `transfer_notifications`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `accountability_forms`
--
ALTER TABLE `accountability_forms`
  ADD CONSTRAINT `accountability_forms_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `asset_assignments` (`id`);

--
-- Constraints for table `anomaly_alerts`
--
ALTER TABLE `anomaly_alerts`
  ADD CONSTRAINT `anomaly_alerts_found_department_id_foreign` FOREIGN KEY (`found_department_id`) REFERENCES `departments` (`id`);

--
-- Constraints for table `assets`
--
ALTER TABLE `assets`
  ADD CONSTRAINT `assets_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `asset_categories` (`id`),
  ADD CONSTRAINT `assets_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`),
  ADD CONSTRAINT `assets_purchase_request_id_foreign` FOREIGN KEY (`purchase_request_id`) REFERENCES `purchase_requests` (`id`),
  ADD CONSTRAINT `assets_supplier_id_foreign` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`);

--
-- Constraints for table `asset_assignments`
--
ALTER TABLE `asset_assignments`
  ADD CONSTRAINT `asset_assignments_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `asset_assignments_asset_unit_id_foreign` FOREIGN KEY (`asset_unit_id`) REFERENCES `asset_units` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `asset_assignments_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`),
  ADD CONSTRAINT `asset_assignments_purchase_request_id_foreign` FOREIGN KEY (`purchase_request_id`) REFERENCES `purchase_requests` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `asset_transfers`
--
ALTER TABLE `asset_transfers`
  ADD CONSTRAINT `asset_transfers_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `asset_transfers_asset_unit_id_foreign` FOREIGN KEY (`asset_unit_id`) REFERENCES `asset_units` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `asset_transfers_from_department_id_foreign` FOREIGN KEY (`from_department_id`) REFERENCES `departments` (`id`),
  ADD CONSTRAINT `asset_transfers_to_department_id_foreign` FOREIGN KEY (`to_department_id`) REFERENCES `departments` (`id`);

--
-- Constraints for table `asset_units`
--
ALTER TABLE `asset_units`
  ADD CONSTRAINT `asset_units_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `asset_units_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `asset_unit_movements`
--
ALTER TABLE `asset_unit_movements`
  ADD CONSTRAINT `asset_unit_movements_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `asset_unit_movements_asset_unit_id_foreign` FOREIGN KEY (`asset_unit_id`) REFERENCES `asset_units` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `asset_unit_movements_from_department_id_foreign` FOREIGN KEY (`from_department_id`) REFERENCES `departments` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `asset_unit_movements_to_department_id_foreign` FOREIGN KEY (`to_department_id`) REFERENCES `departments` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `assignment_history`
--
ALTER TABLE `assignment_history`
  ADD CONSTRAINT `assignment_history_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `assignment_history_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `asset_assignments` (`id`);

--
-- Constraints for table `assignment_notifications`
--
ALTER TABLE `assignment_notifications`
  ADD CONSTRAINT `assignment_notifications_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `assignment_notifications_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `asset_assignments` (`id`);

--
-- Constraints for table `audit_asset_counts`
--
ALTER TABLE `audit_asset_counts`
  ADD CONSTRAINT `audit_asset_counts_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `audit_asset_counts_audit_id_foreign` FOREIGN KEY (`audit_id`) REFERENCES `physical_audits` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `audit_scans`
--
ALTER TABLE `audit_scans`
  ADD CONSTRAINT `audit_scans_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `audit_scans_asset_unit_id_foreign` FOREIGN KEY (`asset_unit_id`) REFERENCES `asset_units` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `audit_scans_audit_id_foreign` FOREIGN KEY (`audit_id`) REFERENCES `physical_audits` (`id`),
  ADD CONSTRAINT `audit_scans_found_department_id_foreign` FOREIGN KEY (`found_department_id`) REFERENCES `departments` (`id`),
  ADD CONSTRAINT `audit_scans_ocr_scan_id_foreign` FOREIGN KEY (`ocr_scan_id`) REFERENCES `ocr_scans` (`id`);

--
-- Constraints for table `audit_supply_counts`
--
ALTER TABLE `audit_supply_counts`
  ADD CONSTRAINT `audit_supply_counts_audit_id_foreign` FOREIGN KEY (`audit_id`) REFERENCES `physical_audits` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `audit_supply_counts_supply_id_foreign` FOREIGN KEY (`supply_id`) REFERENCES `supplies` (`id`);

--
-- Constraints for table `damage_reports`
--
ALTER TABLE `damage_reports`
  ADD CONSTRAINT `damage_reports_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `damage_reports_asset_unit_id_foreign` FOREIGN KEY (`asset_unit_id`) REFERENCES `asset_units` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `damage_reports_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`);

--
-- Constraints for table `gate_passes`
--
ALTER TABLE `gate_passes`
  ADD CONSTRAINT `gate_passes_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`);

--
-- Constraints for table `maintenance_records`
--
ALTER TABLE `maintenance_records`
  ADD CONSTRAINT `maintenance_records_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `maintenance_records_asset_unit_id_foreign` FOREIGN KEY (`asset_unit_id`) REFERENCES `asset_units` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `ocr_scans`
--
ALTER TABLE `ocr_scans`
  ADD CONSTRAINT `ocr_scans_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`);

--
-- Constraints for table `otp_verifications`
--
ALTER TABLE `otp_verifications`
  ADD CONSTRAINT `otp_verifications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `physical_audits`
--
ALTER TABLE `physical_audits`
  ADD CONSTRAINT `physical_audits_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`);

--
-- Constraints for table `purchase_requests`
--
ALTER TABLE `purchase_requests`
  ADD CONSTRAINT `purchase_requests_procurement_for_request_id_foreign` FOREIGN KEY (`procurement_for_request_id`) REFERENCES `purchase_requests` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `purchase_requests_replenishment_supply_id_foreign` FOREIGN KEY (`replenishment_supply_id`) REFERENCES `supplies` (`id`);

--
-- Constraints for table `return_records`
--
ALTER TABLE `return_records`
  ADD CONSTRAINT `return_records_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `return_records_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `asset_assignments` (`id`);

--
-- Constraints for table `supplies`
--
ALTER TABLE `supplies`
  ADD CONSTRAINT `supplies_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`),
  ADD CONSTRAINT `supplies_supplier_id_foreign` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`);

--
-- Constraints for table `transfer_history`
--
ALTER TABLE `transfer_history`
  ADD CONSTRAINT `transfer_history_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `transfer_history_transfer_id_foreign` FOREIGN KEY (`transfer_id`) REFERENCES `asset_transfers` (`id`);

--
-- Constraints for table `transfer_notifications`
--
ALTER TABLE `transfer_notifications`
  ADD CONSTRAINT `transfer_notifications_anomaly_alert_id_foreign` FOREIGN KEY (`anomaly_alert_id`) REFERENCES `anomaly_alerts` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `transfer_notifications_transfer_id_foreign` FOREIGN KEY (`transfer_id`) REFERENCES `asset_transfers` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
