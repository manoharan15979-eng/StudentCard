
import { useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Download, ArrowLeft } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import StudentPhoto from "../components/StudentPhoto";

function IDCard({ students = [] }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const student = students.find(
    (item) => String(item.id) === String(id)
  );

  const downloadIDCard = async () => {
    if (!cardRef.current) return;

    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const image = canvas.toDataURL("image/png");

      const pdf = new jsPDF("portrait", "mm", "a4");

      const width = 85;
      const height = (canvas.height * width) / canvas.width;

      pdf.addImage(image, "PNG", 62, 40, width, height);
      pdf.save(`${student.name}-ID-Card.pdf`);
    } catch (error) {
      console.error("ID card download failed:", error);
      alert("Unable to download the ID card. Please try again.");
    }
  };

  if (!student) {
    return (
      <div className="page-content">
        <h2>Student Not Found</h2>
        <button onClick={() => navigate("/students")}>
          Back to Students
        </button>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="id-card-heading">
        <button onClick={() => navigate("/students")}>
          <ArrowLeft size={16} /> Back
        </button>
        <h2>Student Identity Card</h2>
        <button onClick={downloadIDCard}>
          <Download size={16} /> Download PDF
        </button>
      </div>

      <div className="id-card" ref={cardRef}>
        <div className="id-card-header">
          <h2>STUDENT ID CARD</h2>
          <p>STUDENT MANAGEMENT SYSTEM</p>
        </div>

        <div className="id-card-body">
          <StudentPhoto
            src={student.photo}
            name={student.name}
            className="id-card-photo"
          />

          <h2>{student.name}</h2>

          <p className="id-card-register">
            {student.registerNo}
          </p>

          <div className="id-card-details">
            <p><strong>Course:</strong> {student.course}</p>
            <p><strong>Department:</strong> {student.department}</p>
            <p><strong>Year:</strong> {student.year}</p>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>Phone:</strong> {student.phone}</p>
          </div>

          <div className="id-card-qr">
            <QRCodeCanvas
              value={JSON.stringify({
                id: student.id,
                registerNo: student.registerNo,
                name: student.name,
              })}
              size={100}
              level="H"
              includeMargin={true}
              fgColor="#111C44"
              bgColor="#FFFFFF"
            />
          </div>
        </div>

        <div className="id-card-footer">
          <p>Authorized Student Identity Card</p>
        </div>
      </div>
    </div>
  );
}

export default IDCard;
