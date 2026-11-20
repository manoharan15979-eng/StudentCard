const DEFAULT_STUDENT_PHOTO = "/images/default-student.svg";

function StudentPhoto({ src, name, className }) {
  const handleError = (event) => {
    if (event.currentTarget.getAttribute("src") !== DEFAULT_STUDENT_PHOTO) {
      event.currentTarget.src = DEFAULT_STUDENT_PHOTO;
    }
  };

  return (
    <img
      src={src || DEFAULT_STUDENT_PHOTO}
      alt={name || "Student profile"}
      className={className}
      onError={handleError}
    />
  );
}

export default StudentPhoto;
