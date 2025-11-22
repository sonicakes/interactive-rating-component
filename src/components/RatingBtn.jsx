const RatingBtn = ({ btn, rating, ratingClick }) => {
  return (
    <div className="rating-btn" onClick={() => ratingClick(btn)}>
      <span> {btn} </span>
    </div>
  );
};

export default RatingBtn;
