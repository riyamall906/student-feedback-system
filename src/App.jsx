
import { useState } from "react";

import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import FacultySummary from "./components/FacultySummary";

import "./App.css";

function App() {

  const [feedbackList, setFeedbackList] = useState([]);

  // Handle new feedback
  const handleFeedbackSubmit = (feedback) => {

    const newFeedback = {
      id: Date.now(),
      ...feedback
    };

    setFeedbackList((prev) => [...prev, newFeedback]);
  };

  // Calculate overall average rating
  const averageRating =
    feedbackList.length > 0
      ? (
          feedbackList.reduce(
            (total, feedback) =>
              total + Number(feedback.rating),
            0
          ) / feedbackList.length
        ).toFixed(1)
      : "0.0";

  return (

    <div className="app">

      {/* Header */}
      <header className="app-header">
        <h1>Student Feedback System</h1>
        <p>Faculty Feedback and Rating Portal</p>
      </header>

      <main className="dashboard">

        {/* Feedback Form */}
        <FeedbackForm onSubmit={handleFeedbackSubmit} />

        {/* Overall Summary */}
        <div className="feedback-summary">

          <div className="summary-card">
            <h2>{averageRating}/5</h2>
            <p>Overall Average Rating</p>
          </div>

          <div className="summary-card">
            <h2>{feedbackList.length}</h2>
            <p>Total Feedback</p>
          </div>

        </div>

        {/* Faculty-wise Summary */}
        <FacultySummary feedbackList={feedbackList} />

        {/* All Submitted Feedback */}
        <FeedbackList feedbackList={feedbackList} />

      </main>

      <footer className="app-footer">
        <p>Student Feedback System | Faculty Rating Portal</p>
      </footer>

    </div>
  );
}

export default App;
