# Cognia Frontend — API Services

This folder contains **frontend-side API service stubs** — thin wrappers over the backend endpoints defined in `api-contract-preview.json`.

The goal is twofold:

1. Give the backend developer a clear, code-level contract of what the frontend expects.
2. Prepare the frontend so that switching from mock data to real API calls is trivial (just replace mock imports with service calls).

> ⚠️ **Status:** the backend is not ready yet. All services are defined but **not yet called** from components. Pages currently use data from `src/mocks/`.

---

## 📁 Structure
# Cognia Frontend — API Services

This folder contains **frontend-side API service stubs** — thin wrappers over the backend endpoints defined in `api-contract-preview.json`.

The goal is twofold:

1. Give the backend developer a clear, code-level contract of what the frontend expects.
2. Prepare the frontend so that switching from mock data to real API calls is trivial (just replace mock imports with service calls).

> ⚠️ **Status:** the backend is not ready yet. All services are defined but **not yet called** from components. Pages currently use data from `src/mocks/`.

---

## 📁 Structure
rc/services/
├── auth.service.ts # login, register (tutor / student / parent), logout, profile
├── students.service.ts # CRUD for students
├── parents.service.ts # CRUD for parents
├── lessons.service.ts # CRUD for lessons + status changes
├── payments.service.ts # payments + mark as paid
├── materials.service.ts # library: list, upload (FormData), delete, usage
├── statistics.service.ts # aggregated metrics for the Statistics page
└── chat.service.ts # contacts, messages, send message


All requests go through the shared `request<T>()` helper in `src/utils/api.ts`, which:

- adds the base URL (`http://localhost:8080`);
- automatically attaches the JWT from the `accessToken` cookie (`Authorization: Bearer <token>`);
- serializes JSON bodies (and skips `Content-Type` for `FormData`);
- handles `204 No Content` responses.

---

## 🔌 Endpoints expected from the backend

### Auth — `/api/auth/*`

| Method | Endpoint | Request body | Response |
|--------|----------|--------------|----------|
| POST | `/api/auth/login` | `{ email, password }` | `{ accessToken, refreshToken, user }` |
| POST | `/api/auth/register/tutor` | `{ email, password, firstName, lastName, phone }` | `204` |
| POST | `/api/auth/register/student` | `{ email, password, firstName, lastName, gradeLevel, schoolName }` | `204` |
| POST | `/api/auth/register/parent` | `{ email, password, firstName, lastName, phone, preferredPaymentMethod }` | `204` |
| POST | `/api/auth/logout` | — | `204` |
| GET | `/api/auth/me` | — | `{ id, email, role, firstName, lastName }` |
| PATCH | `/api/auth/profile` | any subset of the user object | updated user |

`user` shape:
```json
{
  "id": "uuid",
  "email": "tutor@cognia.dev",
  "role": "TUTOR | STUDENT | PARENT",
  "firstName": "Anna",
  "lastName": "Garcia"
}

Students — /api/students/*
Method	Endpoint	Notes
GET	/api/students	list of students linked to the logged-in tutor
GET	/api/students/{id}	single student
POST	/api/students	create student
PATCH	/api/students/{id}	update student
DELETE	/api/students/{id}	delete student
Student fields: id, firstName, lastName, gradeLevel, schoolName, phone?, parentName?, paymentStatus (PAID | PENDING).

Parents — /api/parents/*
Method	Endpoint	Notes
GET	/api/parents	list of parents
POST	/api/parents	create parent
Parent fields: id, firstName, lastName, phone, preferredPaymentMethod (TRANSFER | CARD), children[].

Lessons — /api/lessons/*
Method	Endpoint	Notes
GET	/api/lessons	lessons for the logged-in tutor
POST	/api/lessons	create lesson
PATCH	/api/lessons/{id}/status	body { status } — scheduled / completed / cancelled
DELETE	/api/lessons/{id}	delete lesson
Lesson fields: id, studentId, studentName, subject, date, time, price, status, topic?, description?, objectives?, homework?, materialIds?.

Payments — /api/payments/*
Method	Endpoint	Notes
GET	/api/payments	all payments for the logged-in tutor
PATCH	/api/payments/{id}/pay	mark payment as PAID
DELETE	/api/payments/{id}	delete payment
Payment fields: id, lessonId, studentName, amount, date, status (PAID | PENDING).

Materials — /api/materials/*
Method	Endpoint	Notes
GET	/api/materials	list of materials in the tutor's library
POST	/api/materials	multipart/form-data with fields: name, type (PDF / DOC / PPT), file
DELETE	/api/materials/{id}	delete material
GET	/api/materials/{id}/usages	list of usages: { lessonId, date, studentName, topic }[]
For the POST /api/materials endpoint, the backend must accept multipart uploads (MultipartFile file) and enforce a size limit (suggested: 10 MB).

Statistics — /api/statistics
Method	Endpoint	Notes
GET	/api/statistics	aggregated metrics
Expected response:

json
{
  "monthlyIncome": [{ "month": "Jul", "income": 620 }],
  "lessonsStatus": [{ "month": "Jul", "completed": 18, "cancelled": 2 }],
  "topStudents": [{ "name": "Lucía G.", "lessons": 14 }],
  "homeworkStatus": [{ "name": "Submitted", "value": 78 }],
  "avgGradeBySubject": [{ "subject": "Math", "grade": 8.2 }],
  "attendanceData": [{ "name": "Present", "value": 92 }]
}
Chat — /api/chats/*
Method	Endpoint	Notes
GET	/api/chats/contacts	list of contacts (id, name, role, lastMessage, unread)
GET	/api/chats/{contactId}/messages	list of messages (id, from, text, time)
POST	/api/chats/{contactId}/messages	body { text }
🧪 How to test endpoints before full integration
Once the backend is up, you can call any endpoint directly from the browser console:

js
fetch('http://localhost:8080/api/students', {
  headers: { Authorization: 'Bearer <your-jwt>' },
})
  .then(r => r.json())
  .then(console.log);
Or run npx modern-web-guidance search "fetch with auth" if you need a modern reference.

🚧 What is not done yet (frontend side)
The services are not called from components — pages still use src/mocks/.

utils/api.ts supports JWT + FormData, but no services have been wired into Redux slices yet (e.g. no fetchStudents thunk in usersSlice).

api-contract-preview.json remains the human-readable contract; keep it in sync with this document.

When the backend is ready, integration will follow this pattern:

ts
// Example: replacing mock data in UsersPage with a real API call
import { getStudents } from '../services/students.service';

useEffect(() => {
  getStudents().then(setStudents);
}, []);
🗺️ Roadmap (integration order)
auth.service.ts → connect login, logout, and /api/auth/me.

students.service.ts + parents.service.ts → replace mock tabs in UsersPage.

lessons.service.ts → replace classesSlice initial data with API.

payments.service.ts → replace paymentsSlice initial data.

materials.service.ts → implement real file upload in UploadMaterialModal.

statistics.service.ts → replace mock charts data.

chat.service.ts → polling or WebSocket for messages.
