const http = require("http");
const fs = require("fs");

const PORT = 3003;

const server = http.createServer((request, response) => {
  const url = new URL(request.url, "http://127.0.0.1");
  const params = url.searchParams;

  // Запрос ?hello=<name>
  if (params.has("hello")) {
    const name = params.get("hello");

    if (!name) {
      response.writeHead(400, {
        "Content-Type": "text/plain; charset=utf-8",
      });
      response.end("Enter a name");
      return;
    }

    response.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
    });
    response.end(`Hello, ${name}.`);
    return;
  }

  // Запрос ?users
  if (params.has("users") && params.size === 1) {
    fs.readFile("./data/users.json", "utf8", (error, data) => {
      if (error) {
        response.writeHead(500);
        response.end();
        return;
      }

      response.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
      });
      response.end(data);
    });

    return;
  }

  // Запрос без параметров
  if (params.size === 0) {
    response.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
    });
    response.end("Hello, World!");
    return;
  }

  // Любые другие параметры
  response.writeHead(500);
  response.end();
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Server is running at http://127.0.0.1:${PORT}`);
});
