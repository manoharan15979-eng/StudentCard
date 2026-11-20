
import { useState } from "react";
import {
  Database,
  Download,
  GraduationCap,
  Info,
  RotateCcw,
} from "lucide-react";

function Settings({ students = [], onRestoreDefaults }) {
  const [message, setMessage] = useState("");

  const exportStudents = () => {
    const file = new Blob([JSON.stringify(students, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `studenthub-students-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage(`${students.length} student records exported.`);
  };

  const restoreDefaults = () => {
    const confirmed = window.confirm(
      "Restore the sample student records? This will replace your current records."
    );

    if (!confirmed) return;

    onRestoreDefaults();
    setMessage("Sample student records restored.");
  };

  return (
    <div className="settings-page">

      <div className="page-heading">
        <h1>Settings</h1>
        <p>Manage your StudentHub application information.</p>
      </div>

      <div className="settings-container">

        <div className="settings-card">
          <div className="settings-icon">
            <Database size={24} />
          </div>

          <div className="settings-card-content">
            <h3>Student data</h3>
            <p>
              {students.length} student {students.length === 1 ? "record" : "records"} saved.
              Download a JSON backup of your current student list.
            </p>
            <button
              className="settings-action-button"
              type="button"
              onClick={exportStudents}
            >
              <Download size={17} />
              Export student records
            </button>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-icon">
            <RotateCcw size={24} />
          </div>

          <div className="settings-card-content">
            <h3>Restore sample records</h3>
            <p>
              Replace the current list with the original sample students.
              You will be asked to confirm before records are changed.
            </p>
            <button
              className="settings-action-button settings-action-button-secondary"
              type="button"
              onClick={restoreDefaults}
            >
              <RotateCcw size={17} />
              Restore sample data
            </button>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-icon">
            <GraduationCap size={24} />
          </div>

          <div className="settings-card-content">
            <h3>Student management</h3>
            <p>Manage student records and digital ID cards.</p>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-icon">
            <Info size={24} />
          </div>

          <div className="settings-card-content">
            <h3>About Application</h3>
            <p>StudentHub Version 1.0</p>
            <p>Developed using React and Vite.</p>
          </div>
        </div>

      </div>

      <p className="settings-status" role="status" aria-live="polite">
        {message}
      </p>

    </div>
  );
}

export default Settings;
