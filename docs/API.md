# USO Warkari — Backend API

This document is the backend contract derived from the existing React admin UI
(`src/`). Each endpoint section describes the request, response and error
shapes the frontend already expects. Sample payloads use the seed data shipped
in [`src/data/seed.ts`](../src/data/seed.ts).

- **Base URL** — `/api/v1`
- **Content-Type** — `application/json; charset=utf-8`
- **Auth** — Bearer JWT in `Authorization: Bearer <token>` for all protected
  routes. Auth endpoints (`/auth/*`) are public.
- **IDs** — opaque strings. The frontend never parses them.
- **Dates** — ISO-8601, date-only (`YYYY-MM-DD`) where the UI uses a date
  picker; full timestamps (`YYYY-MM-DDTHH:mm:ssZ`) where the UI shows
  created/updated metadata.
- **Pagination** — page-based query params `?page=1&pageSize=10`. The UI
  already paginates on the client today; the backend should return only the
  current page so it can scale.

---

## Table of Contents

1. [Conventions](#conventions)
2. [Auth](#auth)
3. [Profile (me)](#profile-me)
4. [Roles](#roles)
5. [Users](#users)
6. [Blog Categories](#blog-categories)
7. [Blogs](#blogs)
8. [Dashboard](#dashboard)
9. [Error format](#error-format)
10. [Permissions](#permissions)

---

## Conventions

### Standard success envelope

List endpoints:

```json
{
  "data": [ /* items */ ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "totalItems": 4,
    "totalPages": 1
  }
}
```

Single-resource endpoints:

```json
{ "data": { /* resource */ } }
```

Mutation endpoints (`POST`, `PUT`, `DELETE`) return the resulting resource
(or `{ "data": null }` for delete).

### Standard error envelope

```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Email is required.",
    "fields": {
      "email": "Email is required."
    }
  }
}
```

See [Error format](#error-format) for the full list of codes.

### Common query params for list endpoints

| Param      | Type   | Notes                                                                     |
| ---------- | ------ | ------------------------------------------------------------------------- |
| `page`     | int    | 1-based. Default `1`.                                                     |
| `pageSize` | int    | Default `10` (`5` for `/roles`).                                          |
| `search`   | string | Free-text. See per-endpoint section for the fields searched.              |
| `sort`     | string | Optional. Format `field:asc` or `field:desc`. Default per endpoint below. |

---

## Auth

The UI ships a static admin credential **`admin@uso.com` / `admin123`** in
`AuthContext.tsx` plus a local sign-up that stores users in `localStorage`.
The backend should replace both with a real account store.

### POST `/auth/signin`

Sign in with email + password. Backend issues a JWT (or session cookie).

**Request**

```json
{
  "email": "admin@uso.com",
  "password": "admin123",
  "remember": true
}
```

| Field      | Type    | Required | Notes                                                              |
| ---------- | ------- | -------- | ------------------------------------------------------------------ |
| `email`    | string  | yes      | Case-insensitive lookup.                                           |
| `password` | string  | yes      | Plain text over TLS; backend hashes.                               |
| `remember` | boolean | no       | When `true`, return a long-lived token (e.g. 30d). Default `false` |

**Response — 200**

```json
{
  "data": {
    "token": "eyJhbGciOi...",
    "expiresAt": "2026-06-16T10:30:00Z",
    "user": {
      "id": "user-1",
      "first_name": "Lindsey",
      "last_name": "Curtis",
      "email": "lindsey.curtis@example.com",
      "mobile_no": "9876543210",
      "role_id": "role-1",
      "gender": "female",
      "address": "221B Baker Street, London",
      "avatar_url": null
    }
  }
}
```

**Errors**

| HTTP | `error.code`        | When                                       |
| ---- | ------------------- | ------------------------------------------ |
| 400  | `VALIDATION_FAILED` | Missing/invalid email or password format.  |
| 401  | `INVALID_CREDENTIALS` | Email/password combination doesn't match. |
| 423  | `ACCOUNT_LOCKED`    | Too many failed attempts (rate-limit).     |

---

### POST `/auth/signup`

Public registration. Frontend collects the same fields as the Add User modal.

**Request**

```json
{
  "first_name": "Jane",
  "last_name": "Doe",
  "email": "jane.doe@example.com",
  "mobile_no": "9876543211",
  "role_id": "role-4",
  "gender": "female",
  "address": "1 Infinite Loop, Cupertino",
  "password": "secret123",
  "confirm_password": "secret123"
}
```

| Field              | Type   | Required | Validation                            |
| ------------------ | ------ | -------- | ------------------------------------- |
| `first_name`       | string | yes      | trimmed, ≥ 1 char                     |
| `last_name`        | string | yes      | trimmed, ≥ 1 char                     |
| `email`            | string | yes      | RFC 5322, unique                      |
| `mobile_no`        | string | yes      | digits only, 10–15 chars              |
| `role_id`          | string | yes      | must exist in `/roles`                |
| `gender`           | enum   | yes      | `male` \| `female` \| `other`         |
| `address`          | string | yes      | trimmed, ≥ 1 char                     |
| `password`         | string | yes      | ≥ 6 chars                             |
| `confirm_password` | string | yes      | must equal `password`                 |

**Response — 201** — same shape as `/auth/signin`.

**Errors**

| HTTP | `error.code`        | When                              |
| ---- | ------------------- | --------------------------------- |
| 400  | `VALIDATION_FAILED` | Any field rule fails.             |
| 409  | `EMAIL_EXISTS`      | An account already uses that email. |

---

### POST `/auth/signout`

Invalidates the current token (server-side blacklist or session destroy).

**Request** — empty body, requires `Authorization` header.

**Response — 204** — no body.

---

### GET `/auth/me`

Returns the currently authenticated user. The UI calls this on app load to
hydrate `AuthContext` instead of trusting `localStorage`.

**Response — 200** — same `user` shape as `/auth/signin.data.user`.

**Errors** — `401 UNAUTHORIZED` if token is missing/expired.

---

## Profile (me)

The Profile page (`src/pages/UserProfiles.tsx`) has three edit modals:
`UserMetaCard`, `UserInfoCard`, `UserAddressCard`. They all mutate the
currently authenticated user, so they map to a single resource: `/me`.

### GET `/me`

Same response as `/auth/me`.

### PATCH `/me`

Partial update of the current user. Accepts any subset of the writable fields.

**Request** — example from UserInfoCard:

```json
{
  "first_name": "Lindsey",
  "last_name": "Curtis",
  "email": "lindsey.curtis@example.com",
  "mobile_no": "9876543210",
  "role_id": "role-1",
  "gender": "female"
}
```

UserAddressCard sends `{ "address": "..." }`. UserMetaCard sends
`{ "avatar_url": "<data-uri-or-storage-url>" }` after a file upload.

**Response — 200** — `{ "data": <user> }` (the full updated user).

**Errors** — `VALIDATION_FAILED`, `409 EMAIL_EXISTS` if email changes to a taken value.

### POST `/me/avatar`

Multipart upload for the avatar. The UI currently reads the file as a data URI
(`FileReader.readAsDataURL`) and stores it inline; the backend should accept a
real upload and return a hosted URL.

**Request** — `multipart/form-data` with field `file` (image, ≤ 2 MB, types
restricted to `image/*` to match the UI guard in `UserMetaCard.tsx`).

**Response — 200**

```json
{ "data": { "avatar_url": "https://cdn.example.com/avatars/user-1.jpg" } }
```

**Errors**

| HTTP | `error.code`         | When                              |
| ---- | -------------------- | --------------------------------- |
| 400  | `INVALID_FILE_TYPE`  | Not an image.                     |
| 413  | `FILE_TOO_LARGE`     | Larger than 2 MB.                 |

---

## Roles

Resource shape (mirrors `src/types/role.ts`):

```json
{
  "id": "role-1",
  "role_name": "Administrator"
}
```

### GET `/roles`

Lists roles for the Role Management table and for the `<select>` in the User
and Sign-up forms.

**Query**

- `page` (default 1), `pageSize` (default 5 — Role Management uses 5)
- `search` — matches `role_name` (case-insensitive `contains`)
- `sort` — default `role_name:asc`

**Response — 200**

```json
{
  "data": [
    { "id": "role-1", "role_name": "Administrator" },
    { "id": "role-2", "role_name": "Manager" },
    { "id": "role-3", "role_name": "Editor" },
    { "id": "role-4", "role_name": "Viewer" }
  ],
  "pagination": { "page": 1, "pageSize": 5, "totalItems": 4, "totalPages": 1 }
}
```

### GET `/roles/:id`

**Response — 200** — `{ "data": <role> }`. **404 NOT_FOUND** if missing.

### POST `/roles`

**Request**

```json
{ "role_name": "Reviewer" }
```

| Field       | Required | Validation                            |
| ----------- | -------- | ------------------------------------- |
| `role_name` | yes      | trimmed, ≥ 2 chars, unique (case-insensitive) |

**Response — 201** — `{ "data": <role> }`.

**Errors** — `VALIDATION_FAILED`, `409 ROLE_EXISTS`.

### PUT `/roles/:id`

Same body as `POST`. Returns updated role.

**Errors** — `404 NOT_FOUND`, `409 ROLE_EXISTS`.

### DELETE `/roles/:id`

**Response — 204** — no body.

**Errors** — `404 NOT_FOUND`, `409 ROLE_IN_USE` if any user references it
(frontend currently allows the action; the backend should block to keep
referential integrity).

---

## Users

Resource shape (mirrors `src/types/user.ts`):

```json
{
  "id": "user-1",
  "first_name": "Lindsey",
  "last_name": "Curtis",
  "email": "lindsey.curtis@example.com",
  "mobile_no": "9876543210",
  "role_id": "role-1",
  "gender": "female",
  "address": "221B Baker Street, London",
  "avatar_url": null
}
```

### GET `/users`

Used by User Management.

**Query**

- `page` (default 1), `pageSize` (default 10)
- `search` — matches `first_name | last_name | email | mobile_no | address |
  role.role_name` (case-insensitive contains)
- `role_id` — optional filter by role
- `sort` — default `first_name:asc`

**Response — 200**

```json
{
  "data": [
    {
      "id": "user-1",
      "first_name": "Lindsey",
      "last_name": "Curtis",
      "email": "lindsey.curtis@example.com",
      "mobile_no": "9876543210",
      "role_id": "role-1",
      "gender": "female",
      "address": "221B Baker Street, London"
    },
    {
      "id": "user-2",
      "first_name": "Kaiya",
      "last_name": "George",
      "email": "kaiya.george@example.com",
      "mobile_no": "9123456780",
      "role_id": "role-2",
      "gender": "female",
      "address": "742 Evergreen Terrace, Springfield"
    }
  ],
  "pagination": { "page": 1, "pageSize": 10, "totalItems": 4, "totalPages": 1 }
}
```

### GET `/users/:id`

**Response — 200** — `{ "data": <user> }`. **404 NOT_FOUND** if missing.

### POST `/users`

Used by the Add User modal (`UserFormModal`).

**Request**

```json
{
  "first_name": "Jane",
  "last_name": "Doe",
  "email": "jane.doe@example.com",
  "mobile_no": "9876543211",
  "role_id": "role-3",
  "gender": "female",
  "address": "1 Infinite Loop, Cupertino",
  "password": "secret123",
  "confirm_password": "secret123"
}
```

Same validation table as [`/auth/signup`](#post-authsignup). The backend should
hash `password` before persistence and discard `confirm_password`.

**Response — 201** — `{ "data": <user> }` (no password echoed back).

**Errors** — `VALIDATION_FAILED`, `409 EMAIL_EXISTS`, `404 ROLE_NOT_FOUND`.

### PUT `/users/:id`

Same body as `POST` but `password` and `confirm_password` are **optional** in
edit mode (UI: "leave blank to keep current"). If both are provided they must
match; if one is provided alone, `VALIDATION_FAILED`.

**Response — 200** — `{ "data": <user> }`.

### DELETE `/users/:id`

**Response — 204** — no body.

**Errors** — `404 NOT_FOUND`, `409 SELF_DELETE_FORBIDDEN` if the caller tries
to delete their own account.

---

## Blog Categories

Resource shape (mirrors `BlogCategory` in `src/types/blog.ts`):

```json
{ "id": "cat-1", "name": "Technology" }
```

Today categories are only **read** from the UI (used in the `<select>` of the
blog form and shown as the category name in the table). The UI has no admin
page for categories, but the backend should still expose full CRUD so an admin
tool or seed script can manage them.

| Method | Path              | Body / Query                                      | Notes                |
| ------ | ----------------- | ------------------------------------------------- | -------------------- |
| GET    | `/categories`     | `?search=&page=&pageSize=&sort=name:asc`          | Read by blog form    |
| GET    | `/categories/:id` | —                                                 |                      |
| POST   | `/categories`     | `{ "name": "string (unique, ≥ 2 chars)" }`        | 201 → created        |
| PUT    | `/categories/:id` | same as POST                                      | 200 → updated        |
| DELETE | `/categories/:id` | —                                                 | 409 `CATEGORY_IN_USE` if a blog references it |

---

## Blogs

Resource shape (mirrors `Blog` in `src/types/blog.ts`):

```json
{
  "id": "blog-1",
  "blog_title": "Getting Started with React 19",
  "category_id": "cat-1",
  "author_name": "Lindsey Curtis",
  "featured_image": null,
  "short_description": "An introduction to the new features and APIs shipped in React 19.",
  "blog_description": "<p>React 19 introduces native support for document metadata...</p>",
  "tags": ["react", "frontend", "javascript"],
  "publish_date": "2026-04-12",
  "status": "active",
  "approval_status": "approved"
}
```

Notes:

- `blog_description` is **HTML** produced by the rich-text editor
  (`RichTextEditor.tsx`). Backend should sanitize on write (e.g. DOMPurify) to
  block XSS.
- `tags` is sent by the form as a comma-separated string and parsed client-side
  (`parseTags` in `BlogManagement.tsx`). The API takes/returns it as an array
  to keep the contract clean.
- `author_name` is set by the server from the authenticated user; client never
  sends it.
- `status` defaults to `"active"`, `approval_status` defaults to `"pending"`.

### GET `/blogs`

**Query**

- `page` (default 1), `pageSize` (default 10)
- `search` — matches `blog_title | author_name | short_description | tags |
  category.name`
- `category_id` — filter
- `status` — filter (`active` | `inactive`)
- `approval_status` — filter (`pending` | `approved` | `rejected`)
- `sort` — default `publish_date:desc`

**Response — 200**

```json
{
  "data": [
    {
      "id": "blog-1",
      "blog_title": "Getting Started with React 19",
      "category_id": "cat-1",
      "author_name": "Lindsey Curtis",
      "short_description": "An introduction to the new features and APIs shipped in React 19.",
      "blog_description": "<p>React 19 introduces native support for document metadata...</p>",
      "tags": ["react", "frontend", "javascript"],
      "publish_date": "2026-04-12",
      "status": "active",
      "approval_status": "approved",
      "featured_image": null
    }
  ],
  "pagination": { "page": 1, "pageSize": 10, "totalItems": 4, "totalPages": 1 }
}
```

### GET `/blogs/:id`

**Response — 200** — `{ "data": <blog> }`. Used by `BlogViewModal`.

### POST `/blogs`

Body sent by `BlogFormModal` in `add` mode:

```json
{
  "blog_title": "Scaling Your SaaS Pricing Model",
  "category_id": "cat-2",
  "short_description": "How to evolve from a single-plan startup into tiered, value-based pricing.",
  "blog_description": "<p>Pricing is a product decision as much as a financial one...</p>",
  "tags": ["saas", "pricing", "growth"],
  "publish_date": "2026-03-28",
  "status": "active"
}
```

| Field               | Required | Validation                                         |
| ------------------- | -------- | -------------------------------------------------- |
| `blog_title`        | yes      | trimmed, ≥ 1 char                                  |
| `category_id`       | yes      | must exist in `/categories`                        |
| `short_description` | yes      | trimmed, ≥ 1 char                                  |
| `blog_description`  | yes      | strip-tags length ≥ 1 (matches `isRichTextFilled`) |
| `tags`              | no       | array of strings, default `[]`                     |
| `publish_date`      | yes      | `YYYY-MM-DD`                                       |
| `status`            | no       | enum, default `"active"`                           |

Server sets `author_name` from the auth user and `approval_status = "pending"`.

**Response — 201** — `{ "data": <blog> }`.

**Errors** — `VALIDATION_FAILED`, `404 CATEGORY_NOT_FOUND`.

### PUT `/blogs/:id`

Same body as `POST`. The UI keeps `author_name`, `approval_status` and `status`
unchanged on edit, so the backend should ignore those if sent.

### DELETE `/blogs/:id`

**Response — 204** — no body.

### POST `/blogs/:id/approve`

Approve action from the blog table.

**Request** — empty body.

**Response — 200** — `{ "data": <blog> }` with `approval_status = "approved"`.

### POST `/blogs/:id/revoke-approval`

Toggle approval off (UI shows "Revoke Approval" when a blog is already approved).

**Response — 200** — `{ "data": <blog> }` with `approval_status = "pending"`.

### POST `/blogs/:id/reject`

Reserved — the UI doesn't expose a reject button yet but the data model supports
`"rejected"`. Backend should implement it now to avoid a follow-up migration.

**Request** — optional `{ "reason": "string" }`.

**Response — 200** — `{ "data": <blog> }` with `approval_status = "rejected"`.

### POST `/blogs/:id/featured-image`

Optional multipart upload for `featured_image`. Same rules as `/me/avatar`.

---

## Dashboard

Powers the cards and charts in `src/pages/Dashboard/Home.tsx`. One round-trip
endpoint is cheaper than four; structure it so each widget reads one key.

### GET `/dashboard/summary`

**Response — 200**

```json
{
  "data": {
    "metrics": {
      "totalUsers": 4,
      "totalBlogs": 4,
      "totalRoles": 4,
      "pendingApprovals": 2
    },
    "usersByRole": [
      { "role_id": "role-1", "role_name": "Administrator", "count": 1 },
      { "role_id": "role-2", "role_name": "Manager",       "count": 1 },
      { "role_id": "role-3", "role_name": "Editor",        "count": 1 },
      { "role_id": "role-4", "role_name": "Viewer",        "count": 1 }
    ],
    "blogsByApprovalStatus": {
      "approved": 1,
      "pending": 2,
      "rejected": 1
    },
    "recentBlogs": [
      {
        "id": "blog-1",
        "blog_title": "Getting Started with React 19",
        "category_id": "cat-1",
        "category_name": "Technology",
        "author_name": "Lindsey Curtis",
        "publish_date": "2026-04-12",
        "approval_status": "approved"
      }
    ]
  }
}
```

`recentBlogs` returns at most **5** items sorted by `publish_date` desc — the
limit `RecentBlogs.tsx` currently applies on the client.

---

## Error format

All non-2xx responses use:

```json
{
  "error": {
    "code": "STRING_CODE",
    "message": "Human readable message.",
    "fields": { "fieldName": "Per-field message." }
  }
}
```

`fields` is only present when `code = VALIDATION_FAILED`.

### Codes used across the API

| HTTP | `code`                   | When                                                        |
| ---- | ------------------------ | ----------------------------------------------------------- |
| 400  | `VALIDATION_FAILED`      | Any per-field rule fails. Always include `fields`.          |
| 401  | `UNAUTHORIZED`           | Missing/expired token.                                      |
| 401  | `INVALID_CREDENTIALS`    | `/auth/signin` only.                                        |
| 403  | `FORBIDDEN`              | Caller lacks permission for the action.                     |
| 404  | `NOT_FOUND`              | Resource lookup miss.                                       |
| 404  | `ROLE_NOT_FOUND`         | `role_id` references a deleted role.                        |
| 404  | `CATEGORY_NOT_FOUND`     | `category_id` references a deleted category.                |
| 409  | `EMAIL_EXISTS`           | Conflict on user email.                                     |
| 409  | `ROLE_EXISTS`            | Conflict on role name.                                      |
| 409  | `ROLE_IN_USE`            | Delete blocked because a user still has the role.           |
| 409  | `CATEGORY_IN_USE`        | Delete blocked because a blog still has the category.       |
| 409  | `SELF_DELETE_FORBIDDEN`  | Caller tried to delete themselves.                          |
| 413  | `FILE_TOO_LARGE`         | Upload above the byte cap.                                  |
| 423  | `ACCOUNT_LOCKED`         | Rate-limit triggered on signin.                             |
| 500  | `INTERNAL_ERROR`         | Unhandled server error.                                     |

---

## Permissions

The UI doesn't enforce per-role permissions yet, but the schema makes the
intent obvious. Suggested defaults for the backend to enforce:

| Role          | Users CRUD | Roles CRUD | Blogs CRUD | Approve blogs | View dashboard | Edit own profile |
| ------------- | :--------: | :--------: | :--------: | :-----------: | :------------: | :--------------: |
| Administrator | ✅         | ✅         | ✅         | ✅            | ✅             | ✅               |
| Manager       | ✅ (read/write) | ❌    | ✅         | ✅            | ✅             | ✅               |
| Editor        | ❌         | ❌         | ✅ (own)   | ❌            | ✅             | ✅               |
| Viewer        | ❌         | ❌         | ❌         | ❌            | ✅             | ✅               |

If a caller doesn't have permission for an action, return `403 FORBIDDEN`.
