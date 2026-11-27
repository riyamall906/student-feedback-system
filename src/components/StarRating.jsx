
import "./StarRating.css";

function StarRating({ rating, onRatingChange, maxRating = 5 }) {

  return (
    <div className="star-rating">

      {Array.from({ length: maxRating }, (_, index) => {
        const starValue = index + 1;

        return (
          <button
            key={starValue}
            type="button"
            className={
              starValue <= rating ? "star active" : "star"
            }
            onClick={() => onRatingChange(starValue)}
            aria-label={`Rate ${starValue} out of ${maxRating}`}
            aria-pressed={rating === starValue}
          >
            ★
          </button>
        );
      })}

      <span className="rating-value">
        {rating}/{maxRating}
      </span>

    </div>
  );
}

export default StarRating;
