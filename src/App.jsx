import { useState } from 'react';
import './index.css';
import './App.css';
import AssignmentForm from './components/AssignmentForm';
import AssignmentList from './components/AssignmentList';

function App() {
  const [assignments, setAssignments] = useState([]);

  const addAssignment = (assignment) => {
    const newAssignment = {
      ...assignment,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    setAssignments([...assignments, newAssignment]);
  };

  const deleteAssignment = (id) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  const calculateStats = () => {
    if (assignments.length === 0) return { total: 0, average: 0, late: 0 };

    const total = assignments.length;
    const average = assignments.reduce((sum, a) => sum + a.percentage, 0) / total;
    const late = assignments.filter(a => a.isLate).length;

    return { total, average: average.toFixed(2), late };
  };

  const stats = calculateStats();

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="container">
          <h1 className="fade-in">📚 Assignment Grading System</h1>
          <p className="subtitle fade-in">Track student performance with ease</p>
        </div>
      </header>

      {/* Stats Dashboard */}
      {assignments.length > 0 && (
        <div className="stats-section container fade-in">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Assignments</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⭐</div>
              <div className="stat-value">{stats.average}%</div>
              <div className="stat-label">Average Score</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⏰</div>
              <div className="stat-value">{stats.late}</div>
              <div className="stat-label">Late Submissions</div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container">
        <div className="app-grid">
          {/* Form Section */}
          <section className="form-section slide-in">
            <AssignmentForm onAddAssignment={addAssignment} />
          </section>

          {/* List Section */}
          <section className="list-section slide-in">
            <AssignmentList
              assignments={assignments}
              onDeleteAssignment={deleteAssignment}
            />
          </section>
        </div>
      </main>


    </div>
  );
}

export default App;
