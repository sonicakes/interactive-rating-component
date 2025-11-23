const RatingBtn = ({ btn, index, selected, ratingClick }) => {
  return (
    <div className={`rating-btn ${index === selected ?'active' : ''}`} onClick={() => ratingClick(btn)}>
      <span> {btn} </span>
    </div>
  );
};

export default RatingBtn;
