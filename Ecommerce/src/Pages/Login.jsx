import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./LoginModal.css"; // CSS file link ki gayi hai

// NAYA: Yahan 'onOpenSignup' ka prop add kiya hai
const Login = ({ isOpen, onClose, onOpenSignup }) => {
    const [userLogin, setUserLogin] = useState({ email: "", password: "" });
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    const loginhandler = (e) => {
        const { name, value } = e.target;
        setUserLogin({ ...userLogin, [name]: value });
    };

    const loginSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage("");

        try {
            const response = await axios.post("http://localhost:8500/User/login", userLogin);
            
            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user)); 
                
                const userRole = response.data.user.role; 
                
                // Login successful hone par modal band kar dein
                onClose(); 

                // Role ke hisaab se redirect aur page reload
                if (userRole === "seller") {
                    navigate("/sellerDashboard", { replace: true }); 
                } else if (userRole === "buyer") {
                    // Agar buyer dashboard par hi hai to sirf reload karein taake nayi state update ho
                    navigate("/buyerDashboard", { replace: true }); 
                    window.location.reload(); 
                } else {
                    setErrorMessage("Role error: Aapka role define nahi hai.");
                }
            } else {
                setErrorMessage("Backend se token receive nahi hua!");
            }
        } catch (err) {
            console.error("Login Error:", err);
            setErrorMessage(err.response?.data?.message || "Login failed! Please check your credentials.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Background Overlay: Jab modal open ho to piche andhera/blur ho jayega */}
            <div className={`modal-overlay ${isOpen ? "active" : ""}`} onClick={onClose}></div>

            {/* Main Login Box: Jo right side se udta hua aayega */}
            <div className={`login-slide-box ${isOpen ? "active" : ""}`}>
                
                {/* Close Button */}
                <button className="close-btn" onClick={onClose}>✖</button>

                <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login to Shop Ease</h2>
                
                {errorMessage && (
                    <div style={{ color: "red", marginBottom: "15px", textAlign: "center", fontWeight: "bold" }}>
                        {errorMessage}
                    </div>
                )}

                <form onSubmit={loginSubmit}>
                    <div>
                        <label>Email <span>*</span></label><br />
                        <input
                            className="Fields"
                            type="email"
                            placeholder="Enter Your Email"
                            name="email"
                            value={userLogin.email}
                            onChange={loginhandler}
                            required
                            style={{ width: "95%", padding: "10px", marginTop: "5px", marginBottom: "15px", borderRadius: "5px", border: "1px solid #ccc" }}
                        />
                    </div>

                    <div>
                        <label>Password <span>*</span></label><br />
                        <input
                            className="Fields"
                            type="password"
                            placeholder="Enter Your Password"
                            name="password"
                            value={userLogin.password}
                            onChange={loginhandler}
                            required
                            style={{ width: "95%", padding: "10px", marginTop: "5px", marginBottom: "20px", borderRadius: "5px", border: "1px solid #ccc" }}
                        />
                    </div>

                    <div className="ButtSetter">
                        <button type="submit" disabled={isLoading} style={{ width: "100%", padding: "12px", background: "#e16900", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "16px", fontWeight: "bold" }}>
                            {isLoading ? "Logging in..." : "Login"}
                        </button>
                    </div>
                </form>

                <br />
                <center>
                    <p style={{ marginTop: "10px" }}>
                        Don't have an Account?{" "}
                        <button
                            className="signupBtn"
                            onClick={() => {
                                onClose(); // Pehle Login modal band karo
                                if(onOpenSignup) onOpenSignup(); // Phir Signup Modal khol do
                            }}
                            type="button"
                            style={{ background: "transparent", border: "none", color: "#e16900", fontWeight: "bold", cursor: "pointer", fontSize: "15px" }}
                        >
                            Sign Up
                        </button>
                    </p>
                </center>
            </div>
        </>
    );
};

export default Login;