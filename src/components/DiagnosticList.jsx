
const DiagnosticList = ({ diagnostics }) => {
  return (
    <section className="diagnostic-list">
      <h2>Diagnostic List</h2>

      <div className="diagnostic-table">
        <div className="diagnostic-table-header">
          <span>Problem/Diagnosis</span>
          <span>Description</span>
          <span>Status</span>
        </div>

        <div className="diagnostic-table-body">
          {diagnostics.map((diagnostic, index) => (
            <div
              className="diagnostic-row"
              key={`${diagnostic.name}-${index}`}
            >
              <span>{diagnostic.name}</span>

              <span>{diagnostic.description}</span>

              <span>{diagnostic.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiagnosticList;