
import { useEffect, useState } from 'react';
import { TablesService } from './api/services/TablesService';
import type { Table } from './api/models/Table';

function App() {
  const [tables, setTables] = useState<Table[]>([]);
  const [selectedTableId, setSelectedTableId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    TablesService.listAllTables()
      .then((response) => {
        setTables(response.tables);
        setError(null);
      })
      .catch((err) => {
        setError(err.message || 'Error fetching tables');
        setTables([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app-container">
      <h1>PxAPI Table Selector</h1>
      {loading && <p className="loading">Loading tables...</p>}
      {error && <p className="error">Error: {error}</p>}
      {tables.length > 0 ? (
        <div>
          <label htmlFor="table-select">Choose a table ID:</label>
          <select
            id="table-select"
            value={selectedTableId}
            onChange={(e) => setSelectedTableId(e.target.value)}
          >
            <option value="">-- Select a table --</option>
            {tables.map((table) => (
              <option key={table.id} value={table.id}>
                {table.id} {table.label ? `- ${table.label}` : ''}
              </option>
            ))}
          </select>
          {selectedTableId && (
            <div style={{ marginTop: '1rem' }}>
              <strong>Selected Table ID:</strong> {selectedTableId}
            </div>
          )}
        </div>
      ) : (
        !loading && <p>No tables found.</p>
      )}
      <p className="info">
        Edit <code>src/App.tsx</code> to customize table selection or add more features.
      </p>
    </div>
  );
}

export default App;
