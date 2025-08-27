# Migration 001 - Initial Schema
- Created models: User, Role, ServiceRequest, AuditLog
- Relationships:
  - User → Role
  - ServiceRequest → User
  - AuditLog → User
