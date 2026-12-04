// Full name: Jubelle Kate Pridas
// Section: IV-BSIT C
// Activity code: N6 - Middleware and API Testing
// Date: December 4, 2026

function logger(request, response, next) {
  // Bawat request may method, URL, oras, at pangalan sa terminal.
  console.log(`${new Date().toISOString()} | ${request.method} ${request.url} | Jubelle Kate Pridas`);
  next();
}

function jsonHeader(request, response, next) {
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  next();
}

module.exports = { logger, jsonHeader };

// Sanggunian: Node.js documentation (response headers); middleware flow mula sa activity.
// Draft at testing assistance: OpenAI ChatGPT; review at i-run bago isumite.
