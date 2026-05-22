-- =========================================================
-- REALTIME CRM SAMPLE DATA
-- Challenge 01 - Database Design
-- =========================================================

-- =========================================================
-- ROLES
-- =========================================================

INSERT INTO roles (
    id,
    role_name,
    role_code,
    description
)
VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'Administrator',
    'ADMIN',
    'System administrator'
),
(
    '22222222-2222-2222-2222-222222222222',
    'Staff',
    'STAFF',
    'Customer support staff'
),
(
    '33333333-3333-3333-3333-333333333333',
    'Customer',
    'CUSTOMER',
    'Customer account'
);

-- =========================================================
-- USERS
-- Password demo:
-- password123
-- bcrypt placeholder
-- =========================================================

INSERT INTO users (
    id,
    email,
    password_hash,
    full_name,
    avatar_url,
    status,
    last_login_at
)
VALUES
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'admin@crm.com',
    '$2b$10$abcdefghijklmnopqrstuv',
    'System Admin',
    'https://example.com/avatar/admin.png',
    'ACTIVE',
    NOW()
),
(
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'john.staff@crm.com',
    '$2b$10$abcdefghijklmnopqrstuv',
    'John Support',
    'https://example.com/avatar/john.png',
    'ACTIVE',
    NOW()
),
(
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'sarah.staff@crm.com',
    '$2b$10$abcdefghijklmnopqrstuv',
    'Sarah Customer Care',
    'https://example.com/avatar/sarah.png',
    'ACTIVE',
    NOW()
);

-- =========================================================
-- USER ROLES
-- =========================================================

INSERT INTO user_roles (
    user_id,
    role_id
)
VALUES
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    '11111111-1111-1111-1111-111111111111'
),
(
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    '22222222-2222-2222-2222-222222222222'
),
(
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    '22222222-2222-2222-2222-222222222222'
);

-- =========================================================
-- CUSTOMERS
-- =========================================================

INSERT INTO customers (
    id,
    full_name,
    email,
    phone_number,
    company_name,
    notes,
    status,
    created_by,
    updated_by
)
VALUES
(
    'd1111111-1111-1111-1111-111111111111',
    'Nguyen Van An',
    'an.nguyen@gmail.com',
    '0901000001',
    'ABC Technology',
    'Potential enterprise customer',
    'ACTIVE',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
),
(
    'd2222222-2222-2222-2222-222222222222',
    'Tran Thi Bich',
    'bich.tran@gmail.com',
    '0901000002',
    'Future Media',
    'Interested in CRM integration',
    'LEAD',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
),
(
    'd3333333-3333-3333-3333-333333333333',
    'Le Minh Quan',
    'quan.le@gmail.com',
    '0901000003',
    'Viet Digital',
    'Requested technical consultation',
    'ACTIVE',
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'cccccccc-cccc-cccc-cccc-cccccccccccc'
),
(
    'd4444444-4444-4444-4444-444444444444',
    'Pham Thu Ha',
    'ha.pham@gmail.com',
    '0901000004',
    'Sunshine Group',
    'Waiting for quotation',
    'LEAD',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
),
(
    'd5555555-5555-5555-5555-555555555555',
    'Hoang Gia Bao',
    'bao.hoang@gmail.com',
    '0901000005',
    'Next Solution',
    'Long-term customer',
    'ACTIVE',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
);

-- =========================================================
-- CONVERSATIONS
-- =========================================================

INSERT INTO conversations (
    id,
    customer_id,
    title,
    status,
    assigned_staff_id,
    last_message_at,
    closed_at
)
VALUES
(
    'e1111111-1111-1111-1111-111111111111',
    'd1111111-1111-1111-1111-111111111111',
    'CRM Product Consultation',
    'ASSIGNED',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    NOW(),
    NULL
),
(
    'e2222222-2222-2222-2222-222222222222',
    'd2222222-2222-2222-2222-222222222222',
    'Pricing Discussion',
    'OPEN',
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    NOW(),
    NULL
),
(
    'e3333333-3333-3333-3333-333333333333',
    'd3333333-3333-3333-3333-333333333333',
    'Technical Support',
    'PENDING',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    NOW(),
    NULL
),
(
    'e4444444-4444-4444-4444-444444444444',
    'd5555555-5555-5555-5555-555555555555',
    'Project Completed',
    'CLOSED',
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    NOW(),
    NOW()
);

-- =========================================================
-- CONVERSATION MEMBERS
-- =========================================================

INSERT INTO conversation_members (
    conversation_id,
    user_id
)
VALUES
(
    'e1111111-1111-1111-1111-111111111111',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
),
(
    'e1111111-1111-1111-1111-111111111111',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
),
(
    'e2222222-2222-2222-2222-222222222222',
    'cccccccc-cccc-cccc-cccc-cccccccccccc'
),
(
    'e3333333-3333-3333-3333-333333333333',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
),
(
    'e4444444-4444-4444-4444-444444444444',
    'cccccccc-cccc-cccc-cccc-cccccccccccc'
);

-- =========================================================
-- MESSAGES
-- =========================================================

INSERT INTO messages (
    id,
    conversation_id,
    sender_user_id,
    sender_customer_id,
    message_type,
    content,
    is_edited,
    sent_at
)
VALUES
(
    'f1111111-1111-1111-1111-111111111111',
    'e1111111-1111-1111-1111-111111111111',
    NULL,
    'd1111111-1111-1111-1111-111111111111',
    'TEXT',
    'Hello, I would like to know more about your CRM system.',
    FALSE,
    NOW() - INTERVAL '2 hours'
),
(
    'f2222222-2222-2222-2222-222222222222',
    'e1111111-1111-1111-1111-111111111111',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    NULL,
    'TEXT',
    'Sure, I will help you with product consultation.',
    FALSE,
    NOW() - INTERVAL '1 hour 50 minutes'
),
(
    'f3333333-3333-3333-3333-333333333333',
    'e2222222-2222-2222-2222-222222222222',
    NULL,
    'd2222222-2222-2222-2222-222222222222',
    'TEXT',
    'Can you provide pricing details?',
    FALSE,
    NOW() - INTERVAL '90 minutes'
),
(
    'f4444444-4444-4444-4444-444444444444',
    'e3333333-3333-3333-3333-333333333333',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    NULL,
    'TEXT',
    'We are checking your issue now.',
    FALSE,
    NOW() - INTERVAL '45 minutes'
),
(
    'f5555555-5555-5555-5555-555555555555',
    'e4444444-4444-4444-4444-444444444444',
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    NULL,
    'SYSTEM',
    'Conversation closed successfully.',
    FALSE,
    NOW() - INTERVAL '30 minutes'
);

-- =========================================================
-- ASSIGNMENTS
-- =========================================================

INSERT INTO assignments (
    id,
    conversation_id,
    assigned_to_user_id,
    assigned_by_user_id,
    assigned_at,
    notes
)
VALUES
(
    'a1111111-1111-1111-1111-111111111111',
    'e1111111-1111-1111-1111-111111111111',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    NOW() - INTERVAL '2 hours',
    'Assigned to John for CRM consultation'
),
(
    'a2222222-2222-2222-2222-222222222222',
    'e2222222-2222-2222-2222-222222222222',
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    NOW() - INTERVAL '90 minutes',
    'Assigned to Sarah for pricing support'
);

-- =========================================================
-- NOTIFICATIONS
-- =========================================================

INSERT INTO notifications (
    id,
    user_id,
    title,
    content,
    type,
    is_read,
    read_at
)
VALUES
(
    'b1111111-1111-1111-1111-111111111111',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'New Message',
    'You received a new customer message.',
    'NEW_MESSAGE',
    FALSE,
    NULL
),
(
    'b2222222-2222-2222-2222-222222222222',
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'Conversation Assigned',
    'A new conversation has been assigned to you.',
    'ASSIGNMENT',
    TRUE,
    NOW()
);

-- =========================================================
-- WEBHOOK EVENTS
-- =========================================================

INSERT INTO webhook_events (
    id,
    event_id,
    event_type,
    payload,
    status,
    error_message,
    received_at,
    processed_at
)
VALUES
(
    'c1111111-1111-1111-1111-111111111111',
    'webhook-event-001',
    'message.created',
    '{
        "conversation_id": "e1111111-1111-1111-1111-111111111111",
        "customer_id": "d1111111-1111-1111-1111-111111111111",
        "message": "Webhook test message"
    }',
    'PROCESSED',
    NULL,
    NOW() - INTERVAL '1 hour',
    NOW() - INTERVAL '59 minutes'
),
(
    'c2222222-2222-2222-2222-222222222222',
    'webhook-event-002',
    'message.failed',
    '{
        "conversation_id": "e2222222-2222-2222-2222-222222222222",
        "error": "Invalid payload"
    }',
    'FAILED',
    'Payload validation failed',
    NOW() - INTERVAL '30 minutes',
    NULL
);

-- =========================================================
-- ATTACHMENTS
-- =========================================================

INSERT INTO attachments (
    id,
    message_id,
    file_name,
    original_file_name,
    mime_type,
    file_size,
    storage_path,
    uploaded_by
)
VALUES
(
    'd6666666-6666-6666-6666-666666666666',
    'f2222222-2222-2222-2222-222222222222',
    'crm-brochure.pdf',
    'CRM-Brochure.pdf',
    'application/pdf',
    2048000,
    '/uploads/documents/crm-brochure.pdf',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
);

-- =========================================================
-- ACTIVITY LOGS
-- =========================================================

INSERT INTO activity_logs (
    id,
    actor_user_id,
    action,
    entity_type,
    entity_id,
    old_values,
    new_values,
    ip_address,
    user_agent
)
VALUES
(
    'e5555555-5555-5555-5555-555555555555',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'CREATE_CUSTOMER',
    'CUSTOMER',
    'd1111111-1111-1111-1111-111111111111',
    NULL,
    '{
        "full_name": "Nguyen Van An",
        "status": "ACTIVE"
    }',
    '127.0.0.1',
    'PostmanRuntime/7.37.0'
),
(
    'e6666666-6666-6666-6666-666666666666',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'ASSIGN_CONVERSATION',
    'CONVERSATION',
    'e1111111-1111-1111-1111-111111111111',
    '{
        "assigned_staff_id": null
    }',
    '{
        "assigned_staff_id": "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb"
    }',
    '127.0.0.1',
    'Mozilla/5.0'
);

-- =========================================================
-- END
-- =========================================================