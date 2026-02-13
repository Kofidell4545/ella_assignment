import { useState } from 'react';
import './AssignmentForm.css';

function AssignmentForm({ onAddAssignment }) {
    const [formData, setFormData] = useState({
        studentName: '',
        ascentScore: '',
        attendanceScore: '',
        message: '',
        isLate: false,
        lateReason: '',
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const calculatePercentage = () => {
        const ascent = parseFloat(formData.ascentScore) || 0;
        const attendance = parseFloat(formData.attendanceScore) || 0;
        // Calculate percentage (assuming max 100 for each)
        return ((ascent + attendance) / 2).toFixed(2);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.studentName || !formData.ascentScore || !formData.attendanceScore) {
            alert('Please fill in all required fields');
            return;
        }

        const assignment = {
            ...formData,
            ascentScore: parseFloat(formData.ascentScore),
            attendanceScore: parseFloat(formData.attendanceScore),
            percentage: parseFloat(calculatePercentage()),
        };

        onAddAssignment(assignment);

        // Reset form
        setFormData({
            studentName: '',
            ascentScore: '',
            attendanceScore: '',
            message: '',
            isLate: false,
            lateReason: '',
        });
    };

    const percentage = calculatePercentage();

    return (
        <div className="assignment-form-container card">
            <h2>➕ Add New Assignment</h2>
            <form onSubmit={handleSubmit} className="assignment-form">
                {/* Student Name */}
                <div className="form-group">
                    <label htmlFor="studentName">Student Name *</label>
                    <input
                        type="text"
                        id="studentName"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleChange}
                        placeholder="Enter student name"
                        required
                    />
                </div>

                {/* Score Inputs */}
                <div className="score-grid">
                    <div className="form-group">
                        <label htmlFor="ascentScore">Ascent Score * (0-100)</label>
                        <input
                            type="number"
                            id="ascentScore"
                            name="ascentScore"
                            value={formData.ascentScore}
                            onChange={handleChange}
                            placeholder="0"
                            min="0"
                            max="100"
                            step="0.01"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="attendanceScore">Attendance Score * (0-100)</label>
                        <input
                            type="number"
                            id="attendanceScore"
                            name="attendanceScore"
                            value={formData.attendanceScore}
                            onChange={handleChange}
                            placeholder="0"
                            min="0"
                            max="100"
                            step="0.01"
                            required
                        />
                    </div>
                </div>

                {/* Calculated Percentage */}
                {(formData.ascentScore || formData.attendanceScore) && (
                    <div className="percentage-display">
                        <div className="percentage-label">Calculated Percentage:</div>
                        <div className="percentage-value">{percentage}%</div>
                    </div>
                )}

                {/* Message/Feedback */}
                <div className="form-group">
                    <label htmlFor="message">Message / Feedback</label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Add a message or feedback for the student..."
                        rows="3"
                    />
                </div>

                {/* Late Submission */}
                <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="isLate"
                            checked={formData.isLate}
                            onChange={handleChange}
                        />
                        <span>Mark as Late Submission</span>
                    </label>
                </div>

                {/* Late Reason (conditional) */}
                {formData.isLate && (
                    <div className="form-group late-reason-group">
                        <label htmlFor="lateReason">Reason for Late Submission</label>
                        <textarea
                            id="lateReason"
                            name="lateReason"
                            value={formData.lateReason}
                            onChange={handleChange}
                            placeholder="Explain why this submission is late..."
                            rows="2"
                        />
                    </div>
                )}

                {/* Submit Button */}
                <button type="submit" className="btn-primary submit-btn">
                    ✅ Add Assignment
                </button>
            </form>
        </div>
    );
}

export default AssignmentForm;
