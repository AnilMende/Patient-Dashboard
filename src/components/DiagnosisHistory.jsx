
import VitalCard from "./VitalCard.jsx";
import BloodPressureChart from "./BloodPressureChart.jsx";

const DiagnosisHistory = ({ patient }) => {
  const latestHistory = patient.diagnosis_history[0];

  return (
    <section className="diagnosis-history">
      <h2>Diagnosis History</h2>

      <div className="blood-pressure-section">
        <div className="blood-pressure-header">
          <h3>Blood Pressure</h3>

          <button type="button">
            Last 6 months
          </button>
        </div>

        <div className="blood-pressure-content">
          <BloodPressureChart
            history={patient.diagnosis_history}
          />

          <div className="blood-pressure-summary">
            <div className="pressure-item">
              <div className="pressure-label">
                <span className="pressure-dot systolic"></span>
                <span>Systolic</span>
              </div>

              <strong>
                {latestHistory.blood_pressure.systolic.value}
              </strong>

              <span>
                {latestHistory.blood_pressure.systolic.levels}
              </span>
            </div>

            <div className="pressure-item">
              <div className="pressure-label">
                <span className="pressure-dot diastolic"></span>
                <span>Diastolic</span>
              </div>

              <strong>
                {latestHistory.blood_pressure.diastolic.value}
              </strong>

              <span>
                {latestHistory.blood_pressure.diastolic.levels}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="vital-cards">
        <VitalCard
          title="Respiratory Rate"
          value={latestHistory.respiratory_rate.value}
          unit="bpm"
          status={latestHistory.respiratory_rate.levels}
          type="respiratory"
        />

        <VitalCard
          title="Temperature"
          value={latestHistory.temperature.value}
          unit="°F"
          status={latestHistory.temperature.levels}
          type="temperature"
        />

        <VitalCard
          title="Heart Rate"
          value={latestHistory.heart_rate.value}
          unit="bpm"
          status={latestHistory.heart_rate.levels}
          type="heart"
        />
      </div>
    </section>
  );
};

export default DiagnosisHistory;