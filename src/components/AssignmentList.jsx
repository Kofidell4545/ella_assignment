import AssignmentCard from './AssignmentCard';
import './AssignmentList.css';

function AssignmentList({ assignments, onDeleteAssignment }) {
    const exportToEmail = () => {
        const emailBody = assignments.map((a, index) =>
            `${index + 1}. ${a.studentName}\n` +
            `   Ascent Score: ${a.ascentScore}\n` +
            `   Attendance Score: ${a.attendanceScore}\n` +
            `   Percentage: ${a.percentage}%\n` +
            `   ${a.isLate ? `LATE - Reason: ${a.lateReason}\n` : ''}` +
            `   ${a.message ? `Message: ${a.message}\n` : ''}\n`
        ).join('\n');

        const subject = `Assignment Grades Report - ${new Date().toLocaleDateString()}`;
        const mailtoLink = `mailto:adiyabrons@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

        window.location.href = mailtoLink;
    };

    if (assignments.length === 0) {
        return (
            <div className="assignment-list-container card">
                <h2>📋 Assignments List</h2>
                <div className="empty-state">
                    <div className="empty-icon">📝</div>
                    <h3>No Assignments Yet</h3>
                    <p>Start by adding your first assignment using the form on the left.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="assignment-list-container card">
            <div className="list-header">
                <h2>📋 Assignments List ({assignments.length})</h2>
                <button onClick={exportToEmail} className="btn-secondary export-btn">
                    📧 Export to Email
                </button>
            </div>

            <div className="assignments-grid">
                {assignments.map((assignment) => (
                    <AssignmentCard
                        key={assignment.id}
                        assignment={assignment}
                        onDelete={onDeleteAssignment}
                    />
                ))}
            </div>
        </div>
    );
}

export default AssignmentList;
