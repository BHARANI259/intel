const express = require("express");
const router = express.Router();
const { spawn } = require("child_process");

router.post("/", (req, res) => {
    const code = req.body.code;

    const python = spawn("python", ["optimizer/optimizer.py"]);

    let result = "";

    python.stdin.write(code);
    python.stdin.end();

    python.stdout.on("data", (data) => {
        result += data.toString();
    });

    python.on("close", () => {
        res.json({ optimizedCode: result });
    });
});

module.exports = router;
