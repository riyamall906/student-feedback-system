
import { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import "./App.css";

function App() {

  const [feedbackList, setFeedbackList] = useState([]);

  // Receive feedback from FeedbackForm
  const handleFeedbackSubmit = (feedback) => {

    const newFeedback = {
      id: Date.now(),
      ...feedback
    };

    setFeedbackList((prev) => [...prev, newFeedback]);
  };

  // Calculate average rating
  const averageRating =
    feedbackList.length > 0
      ? (
          feedbackList.reduce(
            (total, feedback) => total + Number(feedback.rating),
            0
          ) / feedbackList.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className="app">

      <header className="app-header">
        <h1>Student Feedback System</h1>
        <p>Faculty Feedback and Rating Portal</p>
      </header>

      <FeedbackForm onSubmit={handleFeedbackSubmit} />

      {/* Average Rating and Total Feedback */}
      <div className="feedback-summary">

        <div className="summary-card">
          <h2>{averageRating}/5</h2>
          <p>Average Rating</p>
        </div>

        <div className="summary-card">
          <h2>{feedbackList.length}</h2>
          <p>Total Feedback</p>
        </div>

      </div>

      {/* Display Submitted Feedback */}
      <FeedbackList feedbackList={feedbackList} />

    </div>
  );
}

export default App;
