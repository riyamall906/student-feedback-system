
import { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import "./App.css";

function App() {

  const [feedbackList, setFeedbackList] = useState([]);

  const handleFeedbackSubmit = (feedback) => {

    const newFeedback = {
      id: Date.now(),
      ...feedback
    };

    setFeedbackList((prev) => [...prev, newFeedback]);

    console.log("New Feedback:", newFeedback);
  };

  return (
    <div className="app">

      <header className="app-header">
        <h1>Student Feedback System</h1>
        <p>Faculty Feedback and Rating Portal</p>
      </header>

      <FeedbackForm onSubmit={handleFeedbackSubmit} />

      <p className="submission-count">
        Total submissions: {feedbackList.length}
      </p>

    </div>
  );
}

export default App;
