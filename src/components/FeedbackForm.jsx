
import { useState } from "react";
import "./FeedbackForm.css";
import StarRating from "./StarRating";

function FeedbackForm({ onSubmit }) {

  const [formData, setFormData] = useState({
    studentName: "",
    studentId: "",
    facultyName: "",
    subject: "",
    rating: 0,
    comment: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });

    setSuccess("");
  };

  // Handle star rating changes
  const handleRatingChange = (value) => {
    setFormData({
      ...formData,
      rating: value
    });

    setErrors({
      ...errors,
      rating: ""
    });

    setSuccess("");
  };

  // Validate form
  const validateForm = () => {
    let newErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = "Student name is required";
    } else if (formData.studentName.trim().length < 2) {
      newErrors.studentName = "Name must contain at least 2 characters";
    }

    if (!formData.studentId.trim()) {
      newErrors.studentId = "Student ID is required";
    }

    if (!formData.facultyName) {
      newErrors.facultyName = "Please select faculty";
    }

    if (!formData.subject) {
      newErrors.subject = "Please select subject";
    }

    if (formData.rating === 0) {
      newErrors.rating = "Please select a rating";
    }

    if (!formData.comment.trim()) {
      newErrors.comment = "Feedback is required";
    } else if (formData.comment.trim().length < 10) {
      newErrors.comment = "Minimum 10 characters required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit feedback
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {

      const feedback = {
        ...formData,
        studentName: formData.studentName.trim(),
        studentId: formData.studentId.trim(),
        rating: Number(formData.rating),
        comment: formData.comment.trim()
      };

      if (onSubmit) {
        onSubmit(feedback);
      }

      setSuccess("Feedback submitted successfully!");

      setFormData({
        studentName: "",
        studentId: "",
        facultyName: "",
        subject: "",
        rating: 0,
        comment: ""
      });

      setErrors({});
    }
  };

  return (
    <div className="feedback-container">

      <div className="feedback-card">

        <h2>Student Feedback Form</h2>

        <p>Share your experience with us</p>

        <form onSubmit={handleSubmit}>

          {/* Student Name */}
          <div className="form-group">
            <label>Student Name</label>

            <input
              type="text"
              name="studentName"
              placeholder="Enter your name"
              value={formData.studentName}
              onChange={handleChange}
            />

            <span className="error">
              {errors.studentName}
            </span>
          </div>

          {/* Student ID */}
          <div className="form-group">
            <label>Student ID</label>

            <input
              type="text"
              name="studentId"
              placeholder="Enter your ID"
              value={formData.studentId}
              onChange={handleChange}
            />

            <span className="error">
              {errors.studentId}
            </span>
          </div>

          {/* Faculty Selection */}
          <div className="form-group">
            <label>Select Faculty</label>

            <select
              name="facultyName"
              value={formData.facultyName}
              onChange={handleChange}
            >
              <option value="">Choose Faculty</option>
              <option value="Dr. Sharma">Dr. Sharma</option>
              <option value="Prof. Verma">Prof. Verma</option>
              <option value="Dr. Gupta">Dr. Gupta</option>
              <option value="Prof. Singh">Prof. Singh</option>
            </select>

            <span className="error">
              {errors.facultyName}
            </span>
          </div>

          {/* Subject Selection */}
          <div className="form-group">
            <label>Select Subject</label>

            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            >
              <option value="">Choose Subject</option>
              <option value="Java">Java</option>
              <option value="DBMS">DBMS</option>
              <option value="DSA">DSA</option>
              <option value="Operating Systems">Operating Systems</option>
            </select>

            <span className="error">
              {errors.subject}
            </span>
          </div>

          {/* Star Rating Component */}
          <div className="form-group">
            <label>Faculty Rating</label>

            <StarRating
              rating={formData.rating}
              onRatingChange={handleRatingChange}
              maxRating={5}
            />

            <span className="error">
              {errors.rating}
            </span>
          </div>

          {/* Feedback */}
          <div className="form-group">
            <label>Your Feedback</label>

            <textarea
              name="comment"
              placeholder="Write your feedback here..."
              value={formData.comment}
              onChange={handleChange}
              rows="4"
            />

            <span className="error">
              {errors.comment}
            </span>
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-btn">
            Submit Feedback
          </button>

          {/* Success Message */}
          {success && (
            <p className="success-message">
              {success}
            </p>
          )}

        </form>

      </div>

    </div>
  );
}

export default FeedbackForm;
