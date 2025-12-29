// FORM SUBMIT
document.getElementById("certificateForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const course = document.getElementById("course").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("date").value;

  // Generate Certificate ID
  const certID =
    "CERT-" +
    Math.random().toString(36).substring(2, 8).toUpperCase() +
    "-" +
    Date.now().toString().slice(-4);

  // Object to send backend
  const certificateData = {
    name,
    course,
    startDate,
    endDate,
    certificateId: certID,
  };

  // BACKEND CALL (MongoDB save)
  fetch("http://localhost:5000/api/certificates/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(certificateData),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log("Saved to MongoDB:", data);
    })
    .catch((err) => {
      console.error("Error saving:", err);
    });

  // UI UPDATE
  document.getElementById("certName").innerText = name;
  document.getElementById("certCourse").innerText = course;
  document.getElementById("certStartDate").innerText =
    new Date(startDate).toDateString();
  document.getElementById("certEndDate").innerText =
    new Date(endDate).toDateString();
  document.getElementById("certDate").innerText =
    new Date().toDateString();
  document.getElementById("certID").innerText = certID;

  document.getElementById("formSection").style.display = "none";
  document.getElementById("certificate").style.display = "block";
  document.getElementById("downloadBtn").style.display = "inline-block";
});


// PDF DOWNLOAD
document.getElementById("downloadBtn").addEventListener("click", async () => {
  const certificate = document.getElementById("certificate");

  // Ensure visible
  certificate.style.display = "block";

  const canvas = await html2canvas(certificate, {
    scale: 3,
    useCORS: true,
  });

  const imgData = canvas.toDataURL("image/png");

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("landscape", "pt", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  pdf.save("Certificate.pdf");
});
