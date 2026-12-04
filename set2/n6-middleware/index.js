// Full name: Jubelle Kate Pridas
// Section: IV-BSIT C
// Activity code: N6 - Middleware and API Testing
// Date: December 4, 2026

const http = require("http");
const { logger, jsonHeader } = require("./middlewares");

const courses = [
  { id: 1, code: "ELEC3", title: "Node.js Programming" },
  { id: 2, code: "ELEC4", title: "Python Programming" },
  { id: 3, code: "ITCAP", title: "Capstone Project" },
];
let nextId = 4;

function sendJson(response, status, data) {
  response.statusCode = status;
  response.end(JSON.stringify(data));
}

async function readJson(request) {
  request.setEncoding("utf8");
  let body = "";
  for await (const chunk of request) {
    body += chunk;
  }
  return JSON.parse(body);
}

function validCourse(data) {
  return data !== null && typeof data === "object" && !Array.isArray(data)
    && typeof data.code === "string" && data.code.trim() !== ""
    && typeof data.title === "string" && data.title.trim() !== "";
}

async function handleRequest(request, response) {
  const path = request.url.split("?")[0];
  const itemRoute = path.match(/^\/api\/courses\/([1-9]\d*)$/);

  if (path === "/api/courses") {
    if (request.method === "GET") {
      sendJson(response, 200, courses);
    } else if (request.method === "POST") {
      const data = await readJson(request);
      if (!validCourse(data)) {
        sendJson(response, 400, { message: "Enter a non-empty code and title." });
        return;
      }
      const course = { id: nextId++, code: data.code.trim(), title: data.title.trim() };
      courses.push(course);
      sendJson(response, 201, course);
    } else {
      response.setHeader("Allow", "GET, POST");
      sendJson(response, 405, { message: "Method not allowed." });
    }
    return;
  }

  if (itemRoute) {
    if (!["GET", "PUT", "DELETE"].includes(request.method)) {
      response.setHeader("Allow", "GET, PUT, DELETE");
      sendJson(response, 405, { message: "Method not allowed." });
      return;
    }
    // Basahin muna ang update bago hanapin ulit ang record sa current array.
    const data = request.method === "PUT" ? await readJson(request) : null;
    const id = Number(itemRoute[1]);
    const index = courses.findIndex(course => course.id === id);
    if (index === -1) {
      sendJson(response, 404, { message: "Course not found." });
      return;
    }
    if (request.method === "GET") {
      sendJson(response, 200, courses[index]);
    } else if (request.method === "PUT") {
      if (!validCourse(data)) {
        sendJson(response, 400, { message: "Enter a non-empty code and title." });
        return;
      }
      courses[index] = { id, code: data.code.trim(), title: data.title.trim() };
      sendJson(response, 200, courses[index]);
    } else {
      const removed = courses.splice(index, 1)[0];
      sendJson(response, 200, { message: "Course deleted.", course: removed });
    }
    return;
  }
  sendJson(response, 404, { message: "Route not found." });
}

const server = http.createServer((request, response) => {
  logger(request, response, () => {
    jsonHeader(request, response, () => {
      handleRequest(request, response).catch(error => {
        if (response.destroyed) return;
        const invalidJson = error instanceof SyntaxError;
        sendJson(response, invalidJson ? 400 : 500, {
          message: invalidJson ? "Invalid JSON body." : "Unable to process the request.",
        });
      });
    });
  });
});

server.listen(3001, () => {
  console.log("N6 - Courses API with Middleware | Jubelle Kate Pridas | IV-BSIT C");
  console.log("API running at http://localhost:3001/api/courses");
});

// Array lang ang storage; babalik sa sample courses kapag ni-restart.
// Sanggunian: Node.js documentation (HTTP methods at request streams).
// Draft at testing assistance: OpenAI ChatGPT; review at i-run bago isumite.
