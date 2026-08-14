
import { Wind, Thermometer, HeartPulse, } from "lucide-react";

const VitalCard = ({
  title,
  value,
  unit,
  status,
  type,
}) => {
  const icons = {
    respiratory: Wind,
    temperature: Thermometer,
    heart: HeartPulse,
  };

  const Icon = icons[type];

  return (
    <div className={`vital-card ${type}`}>
      <div className="vital-icon">
        <Icon size={34} strokeWidth={1.8} />
      </div>

      <span className="vital-title">
        {title}
      </span>

      <strong className="vital-value">
        {value} {unit}
      </strong>

      <span className="vital-status">
        {status}
      </span>
    </div>
  );
};

export default VitalCard;