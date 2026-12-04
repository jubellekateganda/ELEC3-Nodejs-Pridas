# ELEC 3 - Node.js

- **Student:** Jubelle Kate Pridas
- **Section:** IV-BSIT C

## Set 1

| Activity | Description |
| --- | --- |
| [N1 - Project Setup and Package Management](set1/n1-setup/) | Set up an npm project, install dependencies, and start the program with an npm script. |
| [N2 - Modular Calculator](set1/n2-calculator/) | Run arithmetic operations from the command line using CommonJS modules. |
| [N3 - File Manager](set1/n3-file-manager/) | Create, read, append, delete, and list text files. |

### N1 - Run from the repository root

```powershell
Set-Location set1/n1-setup
npm install
npm start
```

[Written answers](set1/n1-setup/N1_answers.pdf)
![N1 Node.js and npm versions](set1/n1-setup/screenshots/n1-version-check.png)

![N1 completed package.json](set1/n1-setup/screenshots/n1-package-json.png)

![N1 npm start output](set1/n1-setup/screenshots/n1-npm-start.png)

### N2 - Run from the repository root

```powershell
node set1/n2-calculator/index.js add 12 8
```

![N2 calculator operations and errors](set1/n2-calculator/screenshots/n2-sample-run.png)

### N3 - Run from the repository root

```powershell
node set1/n3-file-manager/index.js list
node set1/n3-file-manager/index.js read notes.txt
```

![N3 create, read, update, and delete](set1/n3-file-manager/screenshots/n3-file-operations.png)

![N3 listing full paths, filenames, extensions, and contents](set1/n3-file-manager/screenshots/n3-list-files.png)

## Set 2

| Activity | Description |
| --- | --- |
| [N4 - Basic HTTP Server](set2/n4-server/) | Serves Home, About, Contact, and a 404 page using the built-in HTTP module. |
| [N5 - Courses API](set2/n5-api/) | Lists, finds, adds, updates, and deletes courses with JSON responses. |
| [N6 - Middleware and API Testing](set2/n6-middleware/) | Adds a request logger and shared JSON header to the courses API. |

### N4 - Run from the repository root

```powershell
node set2/n4-server/index.js
```

Open http://localhost:8000/ in a browser. Use /about and /contact for the other pages; /missing returns 404. Stop the server with Ctrl+C.

![N4 Home page with the address bar and startup message](set2/n4-server/screenshots/N4_HOME.png)

[About](set2/n4-server/screenshots/N4_ABOUT.png) | [Contact](set2/n4-server/screenshots/N4_CONTACT.png) | [404 page](set2/n4-server/screenshots/N4_NOT_FOUND.png)

### N5 - Run from the repository root

```powershell
node set2/n5-api/index.js
```

Send GET http://localhost:3000/api/courses in Postman to display the three sample courses. See the [endpoint guide](set2/n5-api/README.md) for all five operations. Data resets when the server restarts.

![N5 GET all courses with 200 OK and the server startup message](set2/n5-api/screenshots/N5_GET_ALL.png)

### N6 - Run from the repository root

```powershell
node set2/n6-middleware/index.js
```

Use Postman with http://localhost:3001/api/courses. Both middleware functions call next() before routing. See the [endpoint guide and five screenshots](set2/n6-middleware/README.md) and [written answers](set2/n6-middleware/N6_answers.docx).

![N6 successful DELETE response and terminal logs for all five endpoints](set2/n6-middleware/screenshots/N6_DELETE.png)
