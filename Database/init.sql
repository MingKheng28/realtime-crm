-- =========================================================
-- REALTIME CRM DATABASE INIT
-- Challenge 01 - Database Design
-- PostgreSQL
-- =========================================================

-- =========================================================
-- EXTENSIONS
-- =========================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================================================
-- ENUMS
-- =========================================================

CREATE TYPE user_status_enum AS ENUM (
    'ACTIVE',
    'INACTIVE',
    'SUSPENDED'
);

CREATE TYPE customer_status_enum AS ENUM (
    'LEAD',
    'ACTIVE',
    'INACTIVE'
);

CREATE TYPE conversation_status_enum AS ENUM (
    'OPEN',
    'ASSIGNED',
    'PENDING',
    'CLOSED'
);

CREATE TYPE message_type_enum AS ENUM (
    'TEXT',
    'FILE',
    'SYSTEM'
);

CREATE TYPE notification_type_enum AS ENUM (
    'NEW_MESSAGE',
    'ASSIGNMENT',
    'SYSTEM'
);

CREATE TYPE webhook_status_enum AS ENUM (
    'PENDING',
    'PROCESSED',
    'FAILED'
);

-- =========================================================
-- TABLE: roles
-- =========================================================

CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    role_name VARCHAR(100) NOT NULL,
    role_code VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =========================================================
-- TABLE: users
-- =========================================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,

    full_name VARCHAR(255) NOT NULL,

    avatar_url TEXT,

    status user_status_enum NOT NULL DEFAULT 'ACTIVE',

    last_login_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_users_status
ON users(status);

CREATE INDEX idx_users_created_at
ON users(created_at DESC);

-- =========================================================
-- TABLE: user_roles
-- =========================================================

CREATE TABLE user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id UUID NOT NULL,
    role_id UUID NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_user_roles_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_user_roles_role
        FOREIGN KEY (role_id)
        REFERENCES roles(id)
        ON DELETE CASCADE,

    CONSTRAINT uq_user_roles_user_role
        UNIQUE(user_id, role_id)
);

CREATE INDEX idx_user_roles_user_id
ON user_roles(user_id);

CREATE INDEX idx_user_roles_role_id
ON user_roles(role_id);

-- =========================================================
-- TABLE: customers
-- =========================================================

CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    full_name VARCHAR(255) NOT NULL,

    email VARCHAR(255) UNIQUE,
    phone_number VARCHAR(50) UNIQUE,

    company_name VARCHAR(255),

    notes TEXT,

    status customer_status_enum NOT NULL DEFAULT 'LEAD',

    created_by UUID,
    updated_by UUID,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    deleted_at TIMESTAMPTZ,

    CONSTRAINT fk_customers_created_by
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE SET NULL,

    CONSTRAINT fk_customers_updated_by
        FOREIGN KEY (updated_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);

CREATE INDEX idx_customers_full_name
ON customers(full_name);

CREATE INDEX idx_customers_email
ON customers(email);

CREATE INDEX idx_customers_phone_number
ON customers(phone_number);

CREATE INDEX idx_customers_status
ON customers(status);

-- =========================================================
-- TABLE: conversations
-- =========================================================

CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    customer_id UUID NOT NULL,

    title VARCHAR(255),

    status conversation_status_enum NOT NULL DEFAULT 'OPEN',

    assigned_staff_id UUID,

    last_message_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    closed_at TIMESTAMPTZ,

    CONSTRAINT fk_conversations_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_conversations_assigned_staff
        FOREIGN KEY (assigned_staff_id)
        REFERENCES users(id)
        ON DELETE SET NULL
);

CREATE INDEX idx_conversations_customer_id
ON conversations(customer_id);

CREATE INDEX idx_conversations_status
ON conversations(status);

CREATE INDEX idx_conversations_assigned_staff_id
ON conversations(assigned_staff_id);

CREATE INDEX idx_conversations_last_message_at
ON conversations(last_message_at DESC);

-- =========================================================
-- TABLE: conversation_members
-- =========================================================

CREATE TABLE conversation_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    conversation_id UUID NOT NULL,
    user_id UUID NOT NULL,

    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_conversation_members_conversation
        FOREIGN KEY (conversation_id)
        REFERENCES conversations(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_conversation_members_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT uq_conversation_members
        UNIQUE(conversation_id, user_id)
);

CREATE INDEX idx_conversation_members_conversation_id
ON conversation_members(conversation_id);

CREATE INDEX idx_conversation_members_user_id
ON conversation_members(user_id);

-- =========================================================
-- TABLE: messages
-- =========================================================

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    conversation_id UUID NOT NULL,

    sender_user_id UUID,
    sender_customer_id UUID,

    message_type message_type_enum NOT NULL DEFAULT 'TEXT',

    content TEXT NOT NULL,

    is_edited BOOLEAN NOT NULL DEFAULT FALSE,

    sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_messages_conversation
        FOREIGN KEY (conversation_id)
        REFERENCES conversations(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_messages_sender_user
        FOREIGN KEY (sender_user_id)
        REFERENCES users(id)
        ON DELETE SET NULL,

    CONSTRAINT fk_messages_sender_customer
        FOREIGN KEY (sender_customer_id)
        REFERENCES customers(id)
        ON DELETE SET NULL
);

CREATE INDEX idx_messages_conversation_id
ON messages(conversation_id);

CREATE INDEX idx_messages_sent_at
ON messages(sent_at DESC);

CREATE INDEX idx_messages_conversation_sent_at
ON messages(conversation_id, sent_at DESC);

CREATE INDEX idx_messages_sender_user_id
ON messages(sender_user_id);

-- =========================================================
-- TABLE: assignments
-- =========================================================

CREATE TABLE assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    conversation_id UUID NOT NULL,

    assigned_to_user_id UUID NOT NULL,
    assigned_by_user_id UUID NOT NULL,

    assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    unassigned_at TIMESTAMPTZ,

    notes TEXT,

    CONSTRAINT fk_assignments_conversation
        FOREIGN KEY (conversation_id)
        REFERENCES conversations(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_assignments_assigned_to
        FOREIGN KEY (assigned_to_user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_assignments_assigned_by
        FOREIGN KEY (assigned_by_user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_assignments_conversation_id
ON assignments(conversation_id);

CREATE INDEX idx_assignments_assigned_to_user_id
ON assignments(assigned_to_user_id);

-- =========================================================
-- TABLE: notifications
-- =========================================================

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id UUID NOT NULL,

    title VARCHAR(255) NOT NULL,

    content TEXT NOT NULL,

    type notification_type_enum NOT NULL,

    is_read BOOLEAN NOT NULL DEFAULT FALSE,

    read_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_notifications_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_notifications_user_id
ON notifications(user_id);

CREATE INDEX idx_notifications_user_read
ON notifications(user_id, is_read);

CREATE INDEX idx_notifications_created_at
ON notifications(created_at DESC);

-- =========================================================
-- TABLE: webhook_events
-- =========================================================

CREATE TABLE webhook_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    event_id VARCHAR(255) NOT NULL UNIQUE,

    event_type VARCHAR(100) NOT NULL,

    payload JSONB NOT NULL,

    status webhook_status_enum NOT NULL DEFAULT 'PENDING',

    error_message TEXT,

    received_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    processed_at TIMESTAMPTZ
);

CREATE INDEX idx_webhook_events_status
ON webhook_events(status);

CREATE INDEX idx_webhook_events_received_at
ON webhook_events(received_at DESC);

-- =========================================================
-- TABLE: attachments
-- =========================================================

CREATE TABLE attachments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    message_id UUID NOT NULL,

    file_name VARCHAR(255) NOT NULL,

    original_file_name VARCHAR(255) NOT NULL,

    mime_type VARCHAR(100) NOT NULL,

    file_size BIGINT NOT NULL,

    storage_path TEXT NOT NULL,

    uploaded_by UUID,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_attachments_message
        FOREIGN KEY (message_id)
        REFERENCES messages(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_attachments_uploaded_by
        FOREIGN KEY (uploaded_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);

CREATE INDEX idx_attachments_message_id
ON attachments(message_id);

-- =========================================================
-- TABLE: activity_logs
-- =========================================================

CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    actor_user_id UUID,

    action VARCHAR(100) NOT NULL,

    entity_type VARCHAR(100) NOT NULL,

    entity_id UUID NOT NULL,

    old_values JSONB,

    new_values JSONB,

    ip_address VARCHAR(100),

    user_agent TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_activity_logs_actor
        FOREIGN KEY (actor_user_id)
        REFERENCES users(id)
        ON DELETE SET NULL
);

CREATE INDEX idx_activity_logs_actor_user_id
ON activity_logs(actor_user_id);

CREATE INDEX idx_activity_logs_entity
ON activity_logs(entity_type, entity_id);

CREATE INDEX idx_activity_logs_created_at
ON activity_logs(created_at DESC);

-- =========================================================
-- UPDATED_AT TRIGGER FUNCTION
-- =========================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- =========================================================
-- TRIGGERS
-- =========================================================

CREATE TRIGGER trigger_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_roles_updated_at
BEFORE UPDATE ON roles
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_customers_updated_at
BEFORE UPDATE ON customers
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_conversations_updated_at
BEFORE UPDATE ON conversations
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- =========================================================
-- END
-- =========================================================