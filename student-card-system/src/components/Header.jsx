
import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Bell,
  Check,
  ChevronDown,
  Menu,
  Search,
  Settings,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/Header.css";

function Header({ onMenu, students = [], adminName, onAdminNameChange }) {
  const [openPanel, setOpenPanel] = useState(null);
  const [draftName, setDraftName] = useState(adminName);
  const [accountMessage, setAccountMessage] = useState("");
  const [readSignature, setReadSignature] = useState(
    () => localStorage.getItem("studenthub-read-notifications") || ""
  );
  const actionsRef = useRef(null);

  const inactiveStudents = students.filter(
    (student) => student.status === "Inactive"
  );
  const notificationSignature = inactiveStudents
    .map((student) => String(student.id || student.registerNo))
    .sort()
    .join("|");
  const hasUnreadNotifications =
    inactiveStudents.length > 0 && notificationSignature !== readSignature;
  const nameParts = adminName.trim().split(/\s+/).filter(Boolean);
  const initials =
    nameParts.length > 1
      ? nameParts
          .slice(0, 2)
          .map((part) => part[0])
          .join("")
          .toUpperCase()
      : (nameParts[0] || "AD").slice(0, 2).toUpperCase();

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!actionsRef.current?.contains(event.target)) {
        setOpenPanel(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpenPanel(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const togglePanel = (panel) => {
    if (panel === "account") {
      setDraftName(adminName);
      setAccountMessage("");
    }

    setOpenPanel((currentPanel) =>
      currentPanel === panel ? null : panel
    );
  };

  const saveAccountName = (event) => {
    event.preventDefault();
    const name = draftName.trim();

    if (!name) return;

    onAdminNameChange(name);
    setDraftName(name);
    setAccountMessage("Display name saved.");
  };

  const markNotificationsRead = () => {
    localStorage.setItem(
      "studenthub-read-notifications",
      notificationSignature
    );
    setReadSignature(notificationSignature);
  };

  return (
    <header className="topbar">

      <button
        className="mobile-menu icon-button"
        onClick={onMenu}
        aria-label="Open menu"
      >
        <Menu size={21} />
      </button>

      <div className="top-search">
        <Search size={17} />
        <span>Student Card Management</span>
      </div>

      <div className="top-actions" ref={actionsRef}>
        <div className="header-action">
          <button
            className="icon-button notification-button"
            type="button"
            aria-label="Notifications"
            aria-expanded={openPanel === "notifications"}
            aria-controls="notification-panel"
            onClick={() => togglePanel("notifications")}
          >
            <Bell size={19} />
            {hasUnreadNotifications && (
              <span className="notification-badge">
                {inactiveStudents.length}
              </span>
            )}
          </button>

          {openPanel === "notifications" && (
            <section
              className="header-popover notification-popover"
              id="notification-panel"
              aria-label="Notifications"
            >
              <div className="popover-heading">
                <div>
                  <h2>Notifications</h2>
                  <p>
                    {hasUnreadNotifications
                      ? `${inactiveStudents.length} unread`
                      : "You're all caught up"}
                  </p>
                </div>
                <button
                  className="popover-close"
                  type="button"
                  aria-label="Close notifications"
                  onClick={() => setOpenPanel(null)}
                >
                  <X size={18} />
                </button>
              </div>

              {inactiveStudents.length > 0 ? (
                <>
                  <ul className="notification-list">
                    {inactiveStudents.map((student) => (
                      <li
                        className="notification-item"
                        key={student.id || student.registerNo}
                      >
                        <span className="notification-icon">
                          <AlertCircle size={18} />
                        </span>
                        <span>
                          <strong>{student.name}</strong>
                          <small>
                            {student.registerNo} is marked inactive.
                          </small>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="notification-footer">
                    <Link
                      to="/students"
                      onClick={() => setOpenPanel(null)}
                    >
                      View student records
                    </Link>
                    {hasUnreadNotifications && (
                      <button
                        type="button"
                        onClick={markNotificationsRead}
                      >
                        <Check size={15} />
                        Mark read
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="notification-empty">
                  <Check size={20} />
                  <p>No student alerts right now.</p>
                </div>
              )}
            </section>
          )}
        </div>

        <div className="header-action">
          <button
            className="account-trigger"
            type="button"
            aria-expanded={openPanel === "account"}
            aria-controls="account-panel"
            onClick={() => togglePanel("account")}
          >
            <span className="admin-avatar" aria-hidden="true">
              {initials || "AD"}
            </span>
            <span className="admin-label">
              <b>{adminName}</b>
              <small>Admin account</small>
            </span>
            <ChevronDown size={16} className="account-chevron" />
          </button>

          {openPanel === "account" && (
            <section
              className="header-popover account-popover"
              id="account-panel"
              aria-label="Account settings"
            >
              <div className="popover-heading">
                <div>
                  <h2>Admin account</h2>
                  <p>Update your display name.</p>
                </div>
                <button
                  className="popover-close"
                  type="button"
                  aria-label="Close account menu"
                  onClick={() => setOpenPanel(null)}
                >
                  <X size={18} />
                </button>
              </div>

              <form className="account-form" onSubmit={saveAccountName}>
                <label htmlFor="admin-display-name">Display name</label>
                <input
                  id="admin-display-name"
                  type="text"
                  value={draftName}
                  onChange={(event) => setDraftName(event.target.value)}
                  maxLength={40}
                  required
                />
                <button className="account-save-button" type="submit">
                  Save name
                </button>
                {accountMessage && (
                  <p className="account-message" role="status">
                    {accountMessage}
                  </p>
                )}
              </form>

              <Link
                className="account-settings-link"
                to="/settings"
                onClick={() => setOpenPanel(null)}
              >
                <Settings size={17} />
                Open Settings
              </Link>
            </section>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
