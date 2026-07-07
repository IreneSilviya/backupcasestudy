import { Link } from "react-router-dom";
import "./Register.css";
import { toast } from "react-toastify";

function Register() {

    const handleRegister = (e) => {
        e.preventDeafault();
        toast.success("Registration successful!");
    }
    return (
        <div className="register-container">

                <form className="register-form" onClick={handleRegister}>
                    <h2>Become a Member</h2>
                    <p className="register-quote">Every great reader begins with a single page.</p>
                    <input type="text" placeholder="Full Name" required />
                    <input type="email" placeholder="Library email" required />
                    <input type="password" placeholder="Create password" required />
                    <input type="password" placeholder="Confirm password" required />
                    <button type="submit">Create Memebership</button>
                

                <p>Already a memebr?<Link to="/login">Enter the library</Link>
                </p>
                </form>
        </div>
    );
}

export default Register;