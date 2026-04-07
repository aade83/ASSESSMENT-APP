import { jsPDF } from "jspdf";

export const generateAssessmentPDF = (user, record) => {
  const doc = new jsPDF();
  const date = new Date(record.dateTaken).toLocaleDateString();

  // --- 1. HEADER & BRANDING ---
  doc.setFillColor(99, 102, 241); // Indigo color
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("Mental Health Hub", 20, 25);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Professional Assessment Report", 20, 32);

  // --- 2. USER & SESSION INFO ---
  doc.setTextColor(30, 41, 59); // Slate color
  doc.setFontSize(12);
  doc.text(`Patient Name: ${user.name}`, 20, 55);
  doc.text(`Email: ${user.email}`, 20, 62);
  doc.text(`Date of Assessment: ${date}`, 20, 69);
  
  doc.setLineWidth(0.5);
  doc.setDrawColor(226, 232, 240);
  doc.line(20, 75, 190, 75);

  // --- 3. ASSESSMENT RESULTS ---
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text(record.assessmentName, 20, 90);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Overall Score:", 20, 105);
  
  doc.setFont("helvetica", "bold");
  doc.setTextColor(99, 102, 241);
  doc.text(`${record.score}`, 55, 105);

  doc.setTextColor(30, 41, 59);
  doc.setFont("helvetica", "normal");
  doc.text("Classification:", 20, 115);
  doc.setFont("helvetica", "bold");
  doc.text(record.category, 55, 115);

  // --- 4. INTERPRETATION & RECOMMENDATION ---
  doc.setDrawColor(99, 102, 241);
  doc.setLineWidth(1);
  doc.line(20, 125, 20, 155); // Decorative vertical line

  doc.setFont("helvetica", "italic");
  doc.setFontSize(11);
  doc.setTextColor(71, 85, 105);
  
  // Split text into lines so it doesn't run off the page
  const recommendation = "This screening tool provides an overview of your current patterns. A qualified professional can provide a full evaluation and guidance. It is recommended to track these results over time to observe shifts in your well-being.";
  const splitText = doc.splitTextToSize(recommendation, 160);
  doc.text(splitText, 25, 135);

  // --- 5. FOOTER ---
  doc.setLineWidth(0.5);
  doc.setDrawColor(226, 232, 240);
  doc.line(20, 270, 190, 270);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text("Expert Consultant: Aditya Yadav", 20, 280);
  doc.text("Mental Health Hub | Confidential Report", 135, 280);

  // Save the PDF
  doc.save(`${user.name}_${record.assessmentName.replace(/\s+/g, '_')}.pdf`);
};