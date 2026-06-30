const express = require("express");
const multer = require("multer");
const { transformCandidate } = require("../controllers/transformController");

const router = express.Router();

const upload = multer({
    dest: "uploads/"
});

router.post(
    "/",
    upload.array("files"),
    transformCandidate
);

module.exports = router;