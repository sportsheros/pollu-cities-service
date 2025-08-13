import express from "express";
import helmet from "helmet";
import citiesRouter from "./routes/cities.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

app.use(helmet());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/cities", citiesRouter);
app.use(errorHandler);

export default app;
