const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const User = require("./models/user");

const app = express();
app.use(cors());
app.use(express.json());

connectDB(); // 🔥 connect DB

app.get("/api/name", async (req, res) => {
    const user = await User.findOne();
    res.json({ message: user.name });
});

app.post("/api/name", async (req, res) => {
    const user = new User({ name: req.body.name });
    await user.save();
    res.json({ success: true });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
