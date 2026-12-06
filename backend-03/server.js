const mongoose = require("mongoose");
const express = require("express");

const usersRouter = require("./routes/users");
const booksRouter = require("./routes/books");

const app = express();
const PORT = 3005;

// Позволяет серверу принимать JSON
app.use(express.json());

// Подключаем маршруты
app.use("/users", usersRouter);
app.use("/books", booksRouter);

// Проверочный маршрут
app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

// Обработка неизвестных маршрутов
app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

// Обработка ошибок
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

// Подключение к MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/library")
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Server is running at http://127.0.0.1:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });
