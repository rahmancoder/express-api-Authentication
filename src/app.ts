import cookieParser from "cookie-parser";
import express, { type Application, type Request, type Response } from "express";

import authRoutes from "./api/routes/auth.routes";
import orderRoutes from "./api/routes/order.routes";
import globalErrorHandler from "./middleware/globalErrorHandler";
import logger from "./middleware/logger";

const app: Application = express();

app.use(express.json());

// Need Cookie Parser For RefreshToken save on Browers Cookie, for future need this to generateAccessToken if required
app.use(cookieParser());
app.use(logger);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello world");
});

app.use("/auth", authRoutes);
app.use("/orders", orderRoutes);

app.use(globalErrorHandler);

app.use((req, res, next) => {
  res.status(404).json("what??😠");
});

export default app;
