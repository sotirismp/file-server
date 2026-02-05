import express, { type NextFunction, type Request, type Response } from "express";
import serveIndex from "serve-index";
import basicAuth from "express-basic-auth";

// Env variables
const ROOT_DIR = Bun.env.ROOT_DIR;
const PORT = Number(Bun.env.PORT ?? "3000");
const AUTH_USER = Bun.env.AUTH_USER;
const AUTH_PASS = Bun.env.AUTH_PASS;

const IMAGE_EXT: RegExp = /\.(png|jpe?g|gif|webp|svg)$/i;

if (!ROOT_DIR) throw new Error("ROOT_DIR is missing in .env");
if (!AUTH_USER || !AUTH_PASS) throw new Error("AUTH_USER or AUTH_PASS is missing in .env");

const app = express();

// Basic authentication
app.use(
  basicAuth({
    users: { [AUTH_USER]: AUTH_PASS },
    challenge: true,
  }),
);

// Browse folders (HTML listing)
app.use("/", serveIndex(ROOT_DIR, { icons: true, view: "details" }));

// Redirect image clicks to download URL
app.get(IMAGE_EXT, (req: Request, res: Response, next: NextFunction) => {
  // req.query is ParsedQs; "download" may be string | string[] | undefined
  const download = (req.query as Record<string, unknown>).download;
  const hasDownload =
    typeof download === "string" ? download.length > 0 : Array.isArray(download) ? download.length > 0 : false;

  if (!hasDownload) {
    return res.redirect(`${req.path}?download=1`);
  }
  next();
});

// Static file serving
app.use(
  "/",
  express.static(ROOT_DIR, {
    fallthrough: false,
    setHeaders: (res: Response, _filePath: string) => {
      const url = res.req?.url ?? "";
      const wantsDownload = url.includes("download=1");

      if (wantsDownload) {
        res.setHeader("Content-Disposition", "attachment");
        res.setHeader("X-Content-Type-Options", "nosniff");
      }
    },
  }),
);

// localhost only
app.listen(PORT, "127.0.0.1", () => {
  console.log(`Open http://127.0.0.1:${PORT}`);
  console.log(`Serving: ${ROOT_DIR}`);
});
