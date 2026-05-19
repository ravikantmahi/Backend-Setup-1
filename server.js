const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());

// apis
app.get("/api", (req, res) => {
    res.status(200).json({ status: "Api is Running Successfully" })
})

app.listen(PORT, () => {
    console.log(`Hello server listing on ${PORT}`)
})