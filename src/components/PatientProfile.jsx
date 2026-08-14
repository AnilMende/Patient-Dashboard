import { CalendarDays, Venus, Phone, ShieldCheck, } from "lucide-react";

const PatientProfile = ({ patient }) => {

  const formatDate = (date) => {
    const [month, day, year] = date.split("/");

    const dateObject = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    );

    return dateObject.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <section className="patient-profile">
      <div className="profile-image">
        <img
          src={patient.profile_picture}
          alt={patient.name}
        />
      </div>

      <h2>{patient.name}</h2>

      <div className="profile-information">
        <div className="profile-info-item">
          <span className="profile-info-icon">
            <CalendarDays size={18} />
          </span>

          <div>
            <span>Date Of Birth</span>
            <strong>{formatDate(patient.date_of_birth)}</strong>
          </div>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-icon">
            <Venus size={18} />
          </span>

          <div>
            <span>Gender</span>
            <strong>{patient.gender}</strong>
          </div>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-icon">
            <Phone size={18} />
          </span>

          <div>
            <span>Contact Info</span>
            <strong>{patient.phone_number}</strong>
          </div>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-icon">
            <Phone size={18} />
          </span>

          <div>
            <span>Emergency Contact</span>
            <strong>{patient.emergency_contact}</strong>
          </div>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-icon">
            <ShieldCheck size={18} />
          </span>

          <div>
            <span>Insurance Provider</span>
            <strong>{patient.insurance_type}</strong>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="show-information-button"
      >
        Show All Information
      </button>
    </section>
  );
};

export default PatientProfile;