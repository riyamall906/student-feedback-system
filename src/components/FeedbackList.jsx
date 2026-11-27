
import "./FeedbackList.css";

function FeedbackList({ feedbackList }) {

  return (
    <div className="feedback-list-container">

      <h2>Submitted Feedback</h2>

      {feedbackList.length === 0 ? (
        <p className="empty-message">
          No feedback submitted yet.
        </p>
      ) : (

        <div className="feedback-items">

          {feedbackList.map((feedback) => (

            <div className="feedback-item" key={feedback.id}>

              <div className="feedback-item-header">
                <h3>{feedback.studentName}</h3>

                <span className="feedback-rating">
                  {"★".repeat(feedback.rating)}
                  {"☆".repeat(5 - feedback.rating)}
                  <span className="rating-number">
                    {feedback.rating}/5
                  </span>
                </span>
              </div>

              <p>
                <strong>Student ID:</strong> {feedback.studentId}
              </p>

              <p>
                <strong>Faculty:</strong> {feedback.facultyName}
              </p>

              <p>
                <strong>Subject:</strong> {feedback.subject}
              </p>

              <div className="feedback-comment">
                <strong>Feedback:</strong>
                <p>{feedback.comment}</p>
              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default FeedbackList;
