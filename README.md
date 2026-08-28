# APS-Facility Care — Abbottabad Public School

Premium frontend prototype for the APS Maintenance Management System.

## First launch
1. Extract the ZIP.
2. Open `index.html`.
3. Select **Create the initial administrator**.
4. Create the first real administrator account.
5. Sign in with that account.
6. Use **Users & Access** to create Student/Staff, Maintenance Worker, and additional Administrator accounts.

There are **no demo accounts and no default passwords**.

## Important
This version is a browser-only prototype. Authentication and application data are stored in LocalStorage/sessionStorage and are suitable for testing the UI/workflow, not production security. For real deployment, connect the existing frontend to a server-side authentication system and database.

## Main features
- Role-based Student/Staff, Administrator, and Worker portals
- Secure prototype account creation with SHA-256 password hashing via Web Crypto where available
- User enable/disable controls
- Maintenance request wizard
- Dynamic categories/subcategories and locations
- Request tracking and status timeline
- Admin assignment and worker task updates
- Ratings and notifications
- Reports and house overview
- LocalStorage persistence
- Responsive premium APS green/gold interface


## Updated build — August 2026
- Prebuilt main administrator: AbdulMohidJadoon (credentials supplied separately to the owner).
- Account creation is administrator-only through Admin → Users & Access.
- Student accounts are not pre-created.
- Added full seven-house directory with room counts, offices, facilities, house masters, tutors and bearers.
- Added App section with iOS and APK Coming Soon status.
- Updated house locations and admin dashboard house analytics.
