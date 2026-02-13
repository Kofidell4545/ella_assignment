import './AssignmentCard.css';

function AssignmentCard({ assignment, onDelete }) {
    const getGradeColor = (percentage) => {
        if (percentage >= 90) return 'grade-a';
        if (percentage >= 80) return 'grade-b';
        if (percentage >= 70) return 'grade-c';
        if (percentage >= 60) return 'grade-d';
        return 'grade-f';
    };

    const getGradeLetter = (percentage) => {
        if (percentage >= 90) return 'A';
        if (percentage >= 80) return 'B';
        if (percentage >= 70) return 'C';
        if (percentage >= 60) return 'D';
        return 'F';
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className={`assignment-card ${assignment.isLate ? 'late-card' : ''}`}>
            <div className="card-header">
                <div className="student-info">
                    <h3 className="student-name">👤 {assignment.studentName}</h3>
                    <span className="date-badge">{formatDate(assignment.createdAt)}</span>
                </div>
                <button
                    onClick={() => onDelete(assignment.id)}
                    className="delete-btn"
                    title="Delete assignment"
                >
                    🗑️
                </button>
            </div>

            <div className="scores-section">
                <div className="score-item">
                    <span className="score-label">Ascent Score</span>
                    <span className="score-value">{assignment.ascentScore}</span>
                </div>
                <div className="score-item">
                    <span className="score-label">Attendance Score</span>
                    <span className="score-value">{assignment.attendanceScore}</span>
                </div>
            </div>

            <div className={`percentage-section ${getGradeColor(assignment.percentage)}`}>
                <div className="grade-letter">{getGradeLetter(assignment.percentage)}</div>
                <div className="percentage-info">
                    <div className="percentage-label">Final Score</div>
                    <div className="percentage-number">{assignment.percentage}%</div>
                </div>
            </div>

            {assignment.message && (
                <div className="message-section">
                    <div className="message-label">💬 Feedback:</div>
                    <p className="message-text">{assignment.message}</p>
                </div>
            )}

            {assignment.isLate && (
                <div className="late-section">
                    <div className="late-badge">⏰ LATE SUBMISSION</div>
                    {assignment.lateReason && (
                        <p className="late-reason">
                            <strong>Reason:</strong> {assignment.lateReason}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}

export default AssignmentCard;
