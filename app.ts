import express from "express";
import expressEjsLayout from "express-ejs-layouts";
import cookieParser from "cookie-parser";

import { errorHandler } from "./middlewares/errorHandler.ts";
import { notFoundHandler } from "./controllers/notFoundController.ts";
import router from "./routes/router.ts";
import { cartContext } from "./middlewares/cartContext.ts";
import { authContext } from "./middlewares/authContext.ts";
import cors from "cors";
import apiRouter from "./routes/api/router.ts";
const app = express();
const PORT = 3000;

const COOKIE_SECRET = process.env.COOKIE_SECRET || "full-stock-cookie-secret";
const CORS_ORIGINS = process.env.CORS_ORIGINS || "http://localhost:5173";

app.use(cors({ origin: CORS_ORIGINS, credentials: true }));
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.set("view engine", "ejs");

app.use(expressEjsLayout);

app.use(cookieParser(COOKIE_SECRET));

app.use(authContext);
app.use(cartContext);

app.use(router);
//localhost:3000/api/category
app.use("/api", apiRouter);

app.use(notFoundHandler);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor encendido y escuchando en el puerto ${PORT}`);
});
