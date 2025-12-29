const express = require("express");
const router = express.Router();
const {
  createCertificate,
  getCertificateById
} = require("../controllers/certificateController");

router.post("/create", createCertificate);
router.get("/:certificateId", getCertificateById);

module.exports = router;
