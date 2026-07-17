# Entity-Relationship Diagram (ERD)

## Database Schema Overview

This application demonstrates a simple blog system with the following entities and relationships:

### Entities

#### 1. User
- **Fields**: id, email, name, createdAt, updatedAt
- **Primary Key**: id
- **Unique Constraint**: email

#### 2. Profile
- **Fields**: id, userId, bio, avatar, createdAt, updatedAt
- **Primary Key**: id
- **Foreign Key**: userId (references User.id)

#### 3. Post
- **Fields**: id, title, content, published, authorId, createdAt, updatedAt
- **Primary Key**: id
- **Foreign Key**: authorId (references User.id)

#### 4. Comment
- **Fields**: id, content, postId, authorId, createdAt, updatedAt
- **Primary Key**: id
- **Foreign Keys**: 
  - postId (references Post.id)
  - authorId (references User.id)

#### 5. Tag
- **Fields**: id, name, createdAt
- **Primary Key**: id
- **Unique Constraint**: name

#### 6. PostTag (Junction Table)
- **Fields**: postId, tagId, createdAt
- **Composite Primary Key**: [postId, tagId]
- **Foreign Keys**:
  - postId (references Post.id)
  - tagId (references Tag.id)

## Relationships

### One-to-One (1:1)
- **User ↔ Profile**: Each user can have one profile, each profile belongs to one user.

### One-to-Many (1:N)
- **User → Posts**: One user can have many posts.
- **User → Comments**: One user can have many comments.
- **Post → Comments**: One post can have many comments.

### Many-to-Many (M:N)
- **Post ↔ Tag**: A post can have many tags, and a tag can be used in many posts.
  - Implemented through the PostTag junction table.

## ERD Visualization

```
┌─────────────┐       ┌─────────────┐
│    User     │       │   Profile   │
├─────────────┤       ├─────────────┤
│ id (PK)     │◄──────│ id (PK)     │
│ email (U)   │ 1   1 │ userId (FK) │
│ name        │       │ bio         │
│ createdAt   │       │ avatar      │
│ updatedAt   │       │ createdAt   │
└──────┬──────┘       │ updatedAt   │
       │              └─────────────┘
       │ 1
       │
       │ N
┌──────▼──────┐       ┌─────────────┐
│    Post     │       │   Comment   │
├─────────────┤       ├─────────────┤
│ id (PK)     │◄──────│ id (PK)     │
│ title       │ N   1 │ postId (FK) │
│ content     │       │ content     │
│ published   │       │ authorId(FK)│
│ authorId(FK)│       │ createdAt   │
│ createdAt   │       │ updatedAt   │
│ updatedAt   │       └──────┬──────┘
└──────┬──────┘              │
       │                     │
       │ N                   │ N
       │                     │
┌──────▼──────┐       ┌──────▼──────┐
│  PostTag    │       │    User     │
├─────────────┤       └─────────────┘
│ postId (PK) │
│ tagId (PK)  │
│ createdAt   │
└──────┬──────┘
       │
       │ N
       │
┌──────▼──────┐
│    Tag      │
├─────────────┤
│ id (PK)     │
│ name (U)    │
│ createdAt   │
└─────────────┘
```

## Cascade Rules

- **User deletion**: Cascades to Profile, Posts, and Comments
- **Post deletion**: Cascades to Comments and PostTag relationships
- **Tag deletion**: Cascades to PostTag relationships

## Database Support

This schema is compatible with both:
- **MySQL** (default configuration)
- **PostgreSQL** (change provider in schema.prisma)

To switch between databases, modify the `provider` field in `prisma/schema.prisma`:
- For MySQL: `provider = "mysql"`
- For PostgreSQL: `provider = "postgresql"`
