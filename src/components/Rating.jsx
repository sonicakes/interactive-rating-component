import { useState } from "react";
import RatingBtn from "./RatingBtn";
import SubmitBtn from "./SubmitBtn";
import Feedback from "./Feedback";
import ty from "../assets/illustration-thank-you.svg";
import star from "../assets/icon-star.svg";

const Rating = ({ title, content, btnsLength }) => {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [selected, setSelected] = useState(null);

  const ratingBtns = Array.from({ length: btnsLength }, (_, i) => i + 1);
  const handleClick = (btn, ind) => {
    setRating(btn);
    setSelected(ind);
  };

  const handleSubmit = () => {
    if (rating > 0) {
      setSubmitted(true);
    }
  };
  return (
    <div className="rating-ui">
      {submitted && (
        <div className="feedback-ui">
          <img src={ty}></img>
          {rating > 0 && (
         <Feedback rating={rating} btnsLength={btnsLength}/>
          )}
          <div className="ty-msg">
            <div className="heading">Thank you!</div>
            <div>
              We appreciate you taking the time to give a rating. If you ever
              need more support, don’t hesitate to get in touch!
            </div>
          </div>
        </div>
      )}

      {!submitted && (
        <div>
          <div className="rating-btn logo">
            <img src={star}></img>
          </div>
          <div className="heading">{title}</div>
          <div>{content}</div>
          <div className="btns-wrapper">
            {ratingBtns.map((btn, index) => (
              <RatingBtn
                key={btn}
                btn={btn}
                index={index}
                selected={selected}
                ratingClick={(btn) => handleClick(btn, index)}
              />
            ))}
          </div>
          <SubmitBtn onClick={handleSubmit} disabled = {rating === 0}/>
        </div>
      )}
    </div>
  );
};

export default Rating;
