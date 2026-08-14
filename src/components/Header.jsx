import doctorImage from "../assets/doctor-2.png";

import {
  Home,
  UsersRound,
  CalendarDays,
  MessageSquare,
  CreditCard,
  Settings,
  MoreVertical,
} from "lucide-react";


const Header = () => {
  return (
    <header className="topbar">

      <div className="brand">
        <span className="brand-mark">✦</span>
        <span>Tech.Care</span>
      </div>

      <nav className="navigation">

        <button type="button">
          <Home size={15} />
          <span>Overview</span>
        </button>

        <button
          type="button"
          className="active"
        >
          <UsersRound size={15} />
          <span>Patients</span>
        </button>

        <button type="button">
          <CalendarDays size={15} />
          <span>Schedule</span>
        </button>

        <button type="button">
          <MessageSquare size={15} />
          <span>Message</span>
        </button>

        <button type="button">
          <CreditCard size={15} />
          <span>Transactions</span>
        </button>

      </nav>

      <div className="doctor-profile">

        <div className="doctor-image">
          <img
            src={doctorImage}
            alt="Dr. Jose Simmons"
          />
        </div>

        <div className="doctor-details">
          <strong>Dr. Jose Simmons</strong>
          <span>General Practitioner</span>
        </div>

        <button
          type="button"
          className="header-icon"
          aria-label="Settings"
        >
          <Settings size={18} />
        </button>

        <button
          type="button"
          className="header-icon"
          aria-label="More options"
        >
          <MoreVertical size={18} />
        </button>

      </div>

    </header>
  );
};

export default Header;