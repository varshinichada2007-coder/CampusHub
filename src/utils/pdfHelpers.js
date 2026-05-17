import jsPDF from 'jspdf';

export const generateResume = (user) => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text(user?.name || "Your Name", 20, 20);

    doc.setFontSize(12);
    doc.text("Computer Science Student | SmartCampus", 20, 30);
    doc.text("Email: " + (user?.email || "student@campus.edu"), 20, 40);

    doc.setFontSize(14);
    doc.text("Education", 20, 60);
    doc.setFontSize(12);
    doc.text("B.Tech Computer Science", 20, 70);
    doc.text("2023 - 2027", 20, 78);

    doc.setFontSize(14);
    doc.text("Skills", 20, 95);
    doc.setFontSize(12);
    doc.text("• React.js, Tailwind CSS", 20, 105);
    doc.text("• Event Management", 20, 113);
    doc.text("• QR Code Systems", 20, 121);

    doc.save("Campus_Resume.pdf");
};