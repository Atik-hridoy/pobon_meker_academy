# Pabon Maker Academy — web portal
React + Vite. Preserves the private hosted preview and the existing public landing page.

## Local development
```sh
npm ci
npm run dev
npm test
npm run build
```

## Views
- Public: `#/home`
- Student: `#/dashboard`, with catalogue, saved courses, topic review, live batch reservations and circuit lab.
- Instructor: `#/instructor`, with course editor, draft/publish controls, batch editor, enrollment overview, classroom preview and circuit whiteboard.

The role tabs are a prototype navigation switch, not authentication. Data including course drafts, published courses, enrollments, bookings and topic reviews is stored in browser localStorage. No real payment, subscription, file uploads, multi-user permissions, live video or collaboration. The preview URL field accepts a direct HTTPS video URL. Do not enter real student data in this prototype.

Backend direction: Go API, PostgreSQL app data, Firebase Auth (token verification and roles enforced on server). Flutter GetX Android/iOS shares future API.
# pobon_meker_academy
