import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./signup.css"; // CSS lazmi import karein

const SignupModal = ({ isOpen, onClose, onOpenLogin }) => {
    const [userSignUp, setUserSignUp] = useState({
        name: "",
        role: "",
        email: "",
        password: "",
        date: "",
        Fname: "",
        cnic: ""
    });

    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false); // Nayi loading state

    const navigate = useNavigate();

    function handler(e) {
        const { name, value } = e.target;
        setUserSignUp({
            ...userSignUp,
            [name]: value
        });
        
        setErrors({
            ...errors,
            [name]: ""
        });
    }

    const validateForm = () => {
        let newErrors = {};

        const nameRegex = /^[a-zA-Z\s]+$/;
        if (!userSignUp.name.trim()) {
            newErrors.name = "Name is required";
        } else if (!nameRegex.test(userSignUp.name)) {
            newErrors.name = "Name can only contain alphabets (A-Z, a-z)";
        }

        if (!userSignUp.Fname.trim()) {
            newErrors.Fname = "Father Name is required";
        } else if (!nameRegex.test(userSignUp.Fname)) {
            newErrors.Fname = "Father Name can only contain alphabets";
        }

        const cnicRegex = /^[0-9]{5}-[0-9]{7}-[0-9]{1}$/;
        if (!userSignUp.cnic) {
            newErrors.cnic = "CNIC is required";
        } else if (!cnicRegex.test(userSignUp.cnic)) {
            newErrors.cnic = "Invalid CNIC. Format must be: 00000-0000000-0";
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!userSignUp.email) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(userSignUp.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!userSignUp.password) {
            newErrors.password = "Password is required";
        } else if (userSignUp.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters long";
        } else if (userSignUp.password.includes(" ")) {
            newErrors.password = "Password cannot contain spaces";
        }

        if (!userSignUp.date) {
            newErrors.date = "Date of Birth is required";
        } else {
            const selectedDate = new Date(userSignUp.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0); 
            
            if (selectedDate >= today) {
                newErrors.date = "Date of Birth cannot be today or in the future";
            }
        }

        if (!userSignUp.role) {
            newErrors.role = "Please select a role (Buyer/Seller)";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const Submit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        try {
            const response = await axios.post("http://localhost:8500/User/signup", userSignUp);
            
            alert(response.data.message);
            localStorage.setItem("userEmail", userSignUp.email);

            setUserSignUp({
                role: "", name: "", email: "", password: "", date: "", Fname: "", cnic: ""
            });

            onClose(); // Form success hone par modal band karein
            navigate("/otp"); // Aur OTP page par bhej dein

        } catch (err) {
            alert(err.response?.data?.message || "Something went wrong");
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Background Overlay */}
            <div className={`modal-overlay ${isOpen ? "active" : ""}`} onClick={onClose}></div>

            {/* Signup Slide Box */}
            <div className={`signup-slide-box ${isOpen ? "active" : ""}`}>
                <button className="close-btn" onClick={onClose}>✖</button>

                <h2 style={{ textAlign: "center", marginBottom: "15px", color: "#333" }}>Sign Up</h2>

                <form onSubmit={Submit} className="signup-form-scroll">
                    
                    {/* Role Selection */}
                    <div style={{ marginBottom: "15px", textAlign: "center" }}>
                        <label style={{ fontWeight: "bold", marginRight: "15px" }}>Join as: <span>*</span></label>
                        <input type="radio" name="role" value="buyer" onChange={handler} checked={userSignUp.role === "buyer"} /> <label style={{ marginRight: "10px" }}>Buyer</label>
                        <input type="radio" name="role" value="seller" onChange={handler} checked={userSignUp.role === "seller"} /> <label>Seller</label>
                        {errors.role && <div style={{color: "red", fontSize: "12px", marginTop: "5px"}}>{errors.role}</div>}
                    </div>

                    <div className="input-group">
                        <label>Name: <span>*</span></label>
                        <input className="Fields" type="text" placeholder="Enter Your Name" name="name" onChange={handler} value={userSignUp.name} />
                        {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    <div className="input-group">
                        <label>Father Name: <span>*</span></label>
                        <input className="Fields" type="text" placeholder="Enter Your Father Name" name="Fname" onChange={handler} value={userSignUp.Fname} />
                        {errors.Fname && <span className="error-text">{errors.Fname}</span>}
                    </div>

                    <div className="input-group">
                        <label>CNIC: <span>*</span></label>
                        <input className="Fields" type="text" maxLength={15} placeholder="00000-0000000-0" name="cnic" onChange={handler} value={userSignUp.cnic} />
                        {errors.cnic && <span className="error-text">{errors.cnic}</span>}
                    </div>

                    <div className="input-group">
                        <label>Email: <span>*</span></label>
                        <input className="Fields" type="email" placeholder="Enter your Email" name="email" onChange={handler} value={userSignUp.email} />
                        {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>

                    <div className="input-group">
                        <label>Password: <span>*</span></label>
                        <input className="Fields" type="password" placeholder="Enter your password" name="password" onChange={handler} value={userSignUp.password} />
                        {errors.password && <span className="error-text">{errors.password}</span>}
                    </div>

                    <div className="input-group">
                        <label>Date Of Birth: <span>*</span></label>
                        <input className="Fields" type="date" name="date" onChange={handler} value={userSignUp.date} />
                        {errors.date && <span className="error-text">{errors.date}</span>}
                    </div>

                    <div style={{ marginTop: "20px" }}>
                        <button type="submit" disabled={isLoading} className="submit-btn">
                            {isLoading ? "Signing Up..." : "Sign Up"}
                        </button>
                    </div>
                </form>

                <div style={{ textAlign: "center", marginTop: "15px" }}>
                    <p>
                        Already have an account?{" "}
                        <button 
                            className="switch-btn" 
                            type="button" 
                            onClick={() => {
                                onClose(); // Signup band karein
                                if(onOpenLogin) onOpenLogin(); // Login Modal khol dein
                            }}
                        >
                            Login
                        </button>
                    </p>
                </div>
            </div>
        </>
    );
};

export default SignupModal;