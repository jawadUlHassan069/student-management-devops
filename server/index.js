import { app } from "./app.js";
import { initDb } from "./db.js";

const port = process.env.PORT || 5000;

await initDb();
app.listen(port, () => console.log(`API running on http://localhost:${port}`));