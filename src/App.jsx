
import { useEffect, useState } from "react";
import { getPatients } from "./services/patientApi.js";

import Header from "./components/Header.jsx";
import PatientSidebar from "./components/PatientSidebar.jsx";
import DiagnosisHistory from "./components/DiagnosisHistory.jsx";
import DiagnosticList from "./components/DiagnosticList.jsx";
import PatientProfile from "./components/PatientProfile.jsx";
import LabResults from "./components/LabResults.jsx";

const App = () => {


  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getPatients();

        const jessica = data.find(
          (patient) => patient.name === "Jessica Taylor"
        );

        if (!jessica) {
          throw new Error("Jessica Taylor was not found");
        }

        // console.log("Jessica Taylor complete data:", jessica);

        setPatient(jessica);

      } catch (error) {
        console.error("Failed to fetch patient:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="app">
      <Header />

      <main className="dashboard">

        <PatientSidebar patient={patient} />

        <section className="main-content">
          <DiagnosisHistory patient={patient} />

          <DiagnosticList
            diagnostics={patient.diagnostic_list}
          />
        </section>

        <aside className="right-sidebar">
          <PatientProfile patient={patient} />

          <LabResults
            results={patient.lab_results}
          />
        </aside>

      </main>


    </div>
  );
};

export default App;