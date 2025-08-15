import { Routes, Route } from "react-router-dom";
import LoginForm from "./Components/Loging";
import Header from "./Components/Header" 
import ThankYou from "./Components/ThankYou/ThankYou";

function App() {
  return (
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/header" element={<Header />} />
        <Route path="/thankyou" element={<ThankYou />} />
      </Routes>
  
  );
}

export default App;
