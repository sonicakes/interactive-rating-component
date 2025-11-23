const Feedback = ({ rating, btnsLength }) => {
  return (
    <p className="feedback">
      You selected {rating} out of {btnsLength}
    </p>
  );
};

export default Feedback;
