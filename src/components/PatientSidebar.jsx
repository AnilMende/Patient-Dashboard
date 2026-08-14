
const PatientSidebar = ({ patient }) => {
  return (
    <aside className="patients-sidebar">
      <div className="patients-header">
        <h2>Patients</h2>

        <button
          type="button"
          className="search-button"
          aria-label="Search patients"
        >
          🔍
        </button>
      </div>

      <div className="patient-item active">
        <div className="patient-avatar">
          <img
            src={patient.profile_picture}
            alt={patient.name}
          />
        </div>

        <div className="patient-details">
          <strong>{patient.name}</strong>
          <span>
            {patient.gender}, {patient.age}
          </span>
        </div>

        <button
          type="button"
          className="patient-menu"
          aria-label="Patient options"
        >
          ⋮
        </button>
      </div>
    </aside>
  );
};

export default PatientSidebar;