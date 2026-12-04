
import { Eye, Pencil } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import StudentPhoto from "./StudentPhoto";

function StudentCard({ student, onView, onEdit }) {
  return (
    <div className="student-card">
      <div className="student-card-header">
        <div className="student-card-brand">
          <span className="student-card-mark">SP</span>
          <div>
            <h3>STUDENT PORTAL COLLEGE</h3>
            <p>STUDENT IDENTIFICATION CARD</p>
          </div>
        </div>
        <span className="student-card-year">{student.year}</span>
      </div>

      <div className="student-card-body">
        <StudentPhoto
          src={student.photo}
          name={student.name}
          className="student-photo"
        />

        <div className="student-card-info">
          <div className="student-card-field">
            <span>Student Name</span>
            <h2>{student.name}</h2>
          </div>
          <div className="student-card-field">
            <span>Register Number</span>
            <p>{student.registerNo}</p>
          </div>
          <div className="student-card-field">
            <span>Department</span>
            <p>{student.department}</p>
          </div>
          <div className="student-card-field">
            <span>Course</span>
            <p>{student.course}</p>
          </div>
        </div>

        <div className="student-card-qr">
          <QRCodeCanvas
            value={JSON.stringify({
              id: student.id,
              registerNo: student.registerNo,
              name: student.name,
            })}
            size={68}
            level="H"
            includeMargin={true}
            fgColor="#111C44"
            bgColor="#FFFFFF"
          />
          <span>Scan to identify</span>
        </div>
      </div>

      <div className="student-card-footer">
        <span className="student-card-official">Official Student ID</span>
        <span className={`student-card-status ${student.status === "Active" ? "status-active" : "status-inactive"}`}>
          {student.status}
        </span>
        <div className="student-card-actions">
          <button onClick={() => onView(student)} aria-label={`View ${student.name}`}>
            <Eye size={15} />
          </button>
          <button onClick={() => onEdit(student)} aria-label={`Edit ${student.name}`}>
            <Pencil size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
