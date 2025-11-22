import Rating from "./components/Rating";

function App() {
  return (
    <div className="wrapper">
      <Rating
        title="How did we do?"
        content="Please let us know how we did with your support request. All feedback is appreciated 
  to help us improve our offering!"
        btnsLength={5}
      />
    </div>
  );
}

export default App;
