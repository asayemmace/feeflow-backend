import cors from "cors";

app.use(cors({
  origin: "https://feeflow-frontend.vercel.app",
  credentials: true
}));
