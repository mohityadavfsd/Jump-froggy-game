import express from "express";
import { spawn } from "child_process";
import path from "path";

const app = express();
app.use(express.json());


app.use(express.static("frontend"));

app.post("/calculate", (req, res) => {
    const arr = req.body.array;

    if (!Array.isArray(arr)) {
        return res.json({ jumps: -1, path: [] });
    }

    const executable = process.platform === "win32" ? "frog.exe" : "frog";
    const child = spawn(path.resolve("backend", executable));

    let output = "";

    child.stdout.on("data", (data) => {
        output += data.toString();
    });

    child.stderr.on("data", (data) => {
        console.error("frog stderr:", data.toString());
    });

    child.on("error", (err) => {
        console.error("Failed to spawn frog executable:", err);
        return res.json({ jumps: -1, path: [] });
    });

    child.on("close", () => {
        try {
            res.json(JSON.parse(output));
        } catch {
            res.json({ jumps: -1, path: [] });
        }
    });

    child.stdin.write(arr.length + "\n");
    child.stdin.write(arr.join(" ") + "\n");
    child.stdin.end();
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});