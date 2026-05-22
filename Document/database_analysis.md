# CRM Database Analysis

## 1. Overview

Realtime CRM database designed for:
- customer support
- realtime chat
- role-based access control
- notification handling
- webhook processing

---

## 2. Main Domains

### Identity Domain
- users
- roles
- user_roles

### CRM Domain
- customers
- assignments

### Chat Domain
- conversations
- conversation_members
- messages
- attachments

### System Domain
- notifications
- webhook_events
- activity_logs

---

## 3. Relationships

### users ↔ roles
Many-to-many via user_roles.

### customers ↔ conversations
One customer can have many conversations.

### conversations ↔ messages
One conversation can contain many messages.

### conversations ↔ conversation_members
Used for realtime room permission validation.

---

## 4. Realtime Design Notes

conversation_members is used to validate:
- websocket room join
- message visibility
- authorization

messages table is indexed by:
- conversation_id
- sent_at DESC

to optimize realtime message history queries.

---

## 5. Assignment Flow

Current assignment:
- conversations.assigned_staff_id

Assignment history:
- assignments table

---

## 6. Notification Flow

notifications table stores:
- unread notifications
- assignment notifications
- message notifications

---

## 7. Webhook Design

webhook_events supports:
- idempotency
- retry
- debugging
- payload logging

event_id is UNIQUE.

---

## 8. Security Notes

- UUID primary keys
- password_hash separated
- FK constraints enabled
- audit logging supported

---

## 9. Scalability Notes

Database optimized for:
- pagination
- realtime chat
- conversation inbox
- notification query
- webhook processing