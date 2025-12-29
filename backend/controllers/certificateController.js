const Certificate = require("../models/Certificate");

exports.createCertificate = async (req, res) => {
  try {
    const cert = new Certificate(req.body);
    await cert.save();
    res.status(201).json(cert);
  } catch (err) {
    res.status(500).json({ message: "Error creating certificate" });
  }
};

exports.getCertificateById = async (req, res) => {
  try {
    const cert = await Certificate.findOne({
      certificateId: req.params.certificateId
    });
    if (!cert) return res.status(404).json({ message: "Not Found" });
    res.json(cert);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};
