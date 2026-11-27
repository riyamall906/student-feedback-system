
import "./FacultySummary.css";

function FacultySummary({ feedbackList }) {

  // Group feedback according to faculty
  const facultyData = feedbackList.reduce((acc, feedback) => {

    const faculty = feedback.facultyName;

    if (!acc[faculty]) {
      acc[faculty] = {
        name: faculty,
        totalRating: 0,
        totalFeedback: 0
      };
    }

    acc[faculty].totalRating += Number(feedback.rating);
    acc[faculty].totalFeedback += 1;

    return acc;

  }, {});

  const facultyList = Object.values(facultyData);

  return (
    <div className="faculty-summary-container">

      <h2>Faculty-wise Summary</h2>
      <p className="faculty-subtitle">
        Performance overview based on student feedback
      </p>

      {facultyList.length === 0 ? (

        <p className="faculty-empty">
          No faculty ratings available yet.
        </p>

      ) : (

        <div className="faculty-grid">

          {facultyList.map((faculty) => {

            const average = (
              faculty.totalRating / faculty.totalFeedback
            ).toFixed(1);

            return (

              <div className="faculty-card" key={faculty.name}>

                <h3>{faculty.name}</h3>

                <div className="faculty-average">
                  {average}/5
                </div>

                <div className="faculty-stars">
                  {"★".repeat(Math.round(Number(average)))}
                  {"☆".repeat(5 - Math.round(Number(average)))}
                </div>

                <p>
                  Total Feedback: <strong>{faculty.totalFeedback}</strong>
                </p>

                <p>
                  Average Rating: <strong>{average}/5</strong>
                </p>

              </div>

            );

          })}

        </div>

      )}

    </div>
  );
}

export default FacultySummary;
