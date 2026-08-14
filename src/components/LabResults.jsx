import { Download } from "lucide-react";

const LabResults = ({ results }) => {
  return (
    <section className="lab-results">
      <h2>Lab Results</h2>

      <div className="lab-results-list">
        {results.map((result, index) => (
          <div className="lab-result-item" key={`${result}-${index}`}>
            <span>{result}</span>

            <button
              type="button"
              className="download-button"
              aria-label={`Download ${result}`}
            >
              <Download size={16} />
            </button>
            
          </div>
        ))}
      </div>
    </section>
  );
};

export default LabResults;