
import StudentCard from "./StudentCard";
import "../styles/StudentList.css";

function StudentList({ students = [], onView, onEdit }) {
  return (
    <div className="student-list-section">

      {students.length === 0 ? (
        <div className="empty-state">
          <h3>No Students Found</h3>
          <p>
            No student records match your search or filter.
          </p>
        </div>
      ) : (
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onView={onView}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default StudentList;
