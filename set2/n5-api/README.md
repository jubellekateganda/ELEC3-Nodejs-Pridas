# N5 - Courses API

Jubelle Kate Pridas | IV-BSIT C

Run from the repository root:

```powershell
node set2/n5-api/index.js
```

Base URL: http://localhost:3000

| Method | Endpoint | Purpose | Success status |
| --- | --- | --- | --- |
| GET | /api/courses | List all courses. | 200 |
| GET | /api/courses/:id | Find one course; missing ID returns 404. | 200 |
| POST | /api/courses | Add a course using code and title. | 201 |
| PUT | /api/courses/:id | Replace the code and title of a course. | 200 |
| DELETE | /api/courses/:id | Delete a course and return the removed record. | 200 |

Use Postman or Thunder Client. For POST and PUT, select Body > raw > JSON:

```json
{"code":"ITNET","title":"Networking Basics"}
```

The initial IDs are 1, 2, and 3. The first POST creates ID 4; use that ID for PUT and DELETE. Invalid JSON or empty fields return 400. All responses are JSON. Changes last only until the server restarts. Stop with Ctrl+C.
