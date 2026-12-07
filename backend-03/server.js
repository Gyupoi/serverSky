require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");

const usersRouter = require("./routes/users");
const booksRouter = require("./routes/books");

const app = express();
const PORT = 3005;

// Логирование каждого запроса
app.use((req, res, next) => {
  console.log(req.originalUrl);
  next();
});

// Разрешаем запросы с localhost
app.use(
  cors({
    origin: /^http:\/\/localhost(:\d+)?$/,
  }),
);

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
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Server is running at http://127.0.0.1:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });
