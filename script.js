document.getElementById("certificateForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Get input values
  const name = document.getElementById("name").value;
  const course = document.getElementById("course").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("date").value;

  // Generate unique certificate ID
  const certID = "CERT-" + Math.random().toString(36).substring(2, 8).toUpperCase()
               + "-" + Date.now().toString().slice(-4);

  // Update certificate content
  document.getElementById("certName").innerText = name;
  document.getElementById("certCourse").innerText = course;
  document.getElementById("certStartDate").innerText = new Date(startDate).toDateString();
  document.getElementById("certEndDate").innerText = new Date(endDate).toDateString();
  document.getElementById("certDate").innerText = new Date().toDateString();
  document.getElementById("certID").innerText = certID;

  // Hide the form section & show certificate
  document.getElementById("formSection").style.display = "none";
  document.getElementById("certificate").style.display = "block";
  document.getElementById("downloadBtn").style.display = "inline-block";

  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});

// PDF Download
document.getElementById("downloadBtn").addEventListener("click", function() {
  const { jsPDF } = window.jspdf;

  html2canvas(document.getElementById("certificate")).then(canvas => {
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("l", "mm", "a4");
    const imgWidth = 280;
    const imgHeight = canvas.height * imgWidth / canvas.width;
    pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
    pdf.save("Certificate.pdf");
  });
});
