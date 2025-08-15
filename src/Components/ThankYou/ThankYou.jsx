
import './ThankYou.css';

const ThankYou = () => {
  return (
    <div className="thankyou-container">
      <div className="thankyou-card">
        <h1>🎉 Thank You!</h1>
        <p>Your response has been submitted successfully!</p>
        <a href="/" className="back-home">⬅️ Back to Home</a>
      </div>
    </div>
  );
};

export default ThankYou;
