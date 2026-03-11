import express, { NextFunction, Request, Response } from "express";
import routes from "./routes/routes";
import cors from "cors";
import { config } from "./config/config";
import helmet from "helmet";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin:
      config.NODE_ENV === "production"
        ? "https://shouldbeFEClientDomain.com"
        : "*",
  }),
);
app.use(helmet());

app.use("/api", routes);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.log(err);
  res.status(500).json({
    error: "Internal server error",
  });
});

export default app;
