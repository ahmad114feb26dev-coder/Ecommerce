import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OtpVerification.css";

const OtpVerification = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const navigate = useNavigate();

  const handleChange = (element, index) => {
    const value = element.value;
    
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

   
    if (value !== "" && element.nextSibling) {
      element.nextSibling.focus();
    }
  };


  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "" && e.target.previousSibling) {
        e.target.previousSibling.focus();
      }
    }
  };

  const verifyOTP = async () => {
  
    const fullOtp = otp.join(""); 
    if (fullOtp.length !== 4) {
      setMessage({ text: "Please enter all 4 digits!", type: "error" });
      return;
    }

    const email = localStorage.getItem("userEmail");
    if (!email) {
      setMessage({ text: "Session expired. Please signup again.", type: "error" });
      return;
    }

    try {
      const response = await fetch("http://localhost:8500/User/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: fullOtp }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ text: "Verification Successful! Redirecting...", type: "success" });
        localStorage.removeItem("userEmail"); 
        setTimeout(() => { navigate("/login"); }, 2000);
      } else {
     
        setMessage({ text: data.message, type: "error" });
      }
    } catch (error) {
      setMessage({ text: "Something went wrong. Try again later.", type: "error", error });
    }
  };

  return (
    <div className="otp-wrapper">
      <div className="otp-container">
        <h2>Verify Your Account</h2>
        <p>We emailed you the four-digit code. Enter the code below.</p>

        <div className="otp-inputs">
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              name="otp"
              maxLength="1"
              value={data}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onFocus={(e) => e.target.select()}
            />
          ))}
        </div>

        <button onClick={verifyOTP}>Verify Code</button>
        
        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
};

export default OtpVerification;