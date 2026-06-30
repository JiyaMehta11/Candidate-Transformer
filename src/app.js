const express = require("express");
const cors = require("cors");

const transformRoute = require("./routes/transformRoute");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/transform", transformRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});