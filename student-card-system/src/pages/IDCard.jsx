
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

      const pdf = new jsPDF("landscape", "mm", "a4");

      const width = 180;
      const height = (canvas.height * width) / canvas.width;
      const x = (pdf.internal.pageSize.getWidth() - width) / 2;
      const y = (pdf.internal.pageSize.getHeight() - height) / 2;

      pdf.addImage(image, "PNG", x, y, width, height);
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
          <div className="id-card-brand">
            <span className="id-card-mark">SP</span>
            <div>
              <h2>STUDENT PORTAL COLLEGE</h2>
              <p>STUDENT IDENTIFICATION CARD</p>
            </div>
          </div>
          <span className="id-card-year">{student.year}</span>
        </div>

        <div className="id-card-body">
          <StudentPhoto
            src={student.photo}
            name={student.name}
            className="id-card-photo"
          />

          <div className="id-card-information">
            <div className="id-card-field id-card-name">
              <span>Student Name</span>
              <h2>{student.name}</h2>
            </div>
            <div className="id-card-field">
              <span>Register Number</span>
              <p>{student.registerNo}</p>
            </div>
            <div className="id-card-field">
              <span>Department</span>
              <p>{student.department}</p>
            </div>
            <div className="id-card-field">
              <span>Course</span>
              <p>{student.course}</p>
            </div>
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
            <span>Scan to identify</span>
          </div>
        </div>

        <div className="id-card-footer">
          <p>Official Student Identification</p>
          <span className={`id-card-status ${student.status === "Active" ? "status-active" : "status-inactive"}`}>
            {student.status}
          </span>
        </div>
      </div>
    </div>
  );
}

export default IDCard;
