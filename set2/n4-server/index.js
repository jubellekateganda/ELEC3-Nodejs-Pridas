// Full name: Jubelle Kate Pridas
// Section: IV-BSIT C
// Activity code: N4 - Basic HTTP Server
// Date: December 4, 2026

const http = require("http");

function sendPage(response, status, title, message, method) {
  response.writeHead(status, { "Content-Type": "text/html; charset=utf-8" });
  const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} - Jubelle's N4 Server</title>
</head>
<body>
  <h1>${title}</h1>
  <p>Jubelle Kate Pridas | IV-BSIT C | ELEC 3 - N4</p>
  <nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>
  <hr>
  <p>${message}</p>
</body>
</html>`;
  response.end(method === "HEAD" ? undefined : page);
}

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    sendPage(response, 405, "Method not allowed", "Open a page using GET or HEAD.", request.method);
    return;
  }

  // Kunin ang path; hindi kasama ang query parameters.
  const path = request.url.split("?")[0];
  if (path === "/") {
    sendPage(response, 200, "Home", "Welcome to my Node.js practice server.", request.method);
  } else if (path === "/about") {
    sendPage(response, 200, "About", "I am Jubelle Kate Pridas, an IV-BSIT C student learning Node.js and HTTP routing.", request.method);
  } else if (path === "/contact") {
    sendPage(response, 200, "Contact", "GitHub username: jubellekateganda", request.method);
  } else {
    // Walang matching route, kaya 404 ang response.
    sendPage(response, 404, "Page not found", "This page is unavailable. Use the links above to return to a valid page.", request.method);
  }
});

server.listen(8000, () => {
  console.log("N4 - Basic HTTP Server");
  console.log("Jubelle Kate Pridas | IV-BSIT C");
  console.log("Server running at http://localhost:8000");
});

// Sanggunian: Node.js documentation (http.createServer at HTTP responses).
// Draft at testing assistance: OpenAI ChatGPT; review at i-run bago isumite.
