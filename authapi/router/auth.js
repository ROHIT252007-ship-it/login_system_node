const express = require("express");
const router = express.Router();

router.use(express.json());   // ★ IMPORTANT ★

const { login, signup, otpsend, otp } = require("../controllers/auth.controllers");

router.post("/login", login);
router.post("/signup", signup);
router.post("/otpsend", otpsend);
router.post("/verifyotp", otp);

module.exports = router;
