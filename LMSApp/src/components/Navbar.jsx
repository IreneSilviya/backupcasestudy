import "./Navbar.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {FaHome, FaBook, FaList, FaCalendarAlt, FaUser, FaSignInAlt, FaSearch} from "react-icons/fa";

function Navbar({searchTerm, setSearchTerm}) {

    const navigate = useNavigate();

    const handleLogout= () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("token");
        toast.success("Logged out successfully!");
        navigate("/login");
    };

    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    return (
        <header className="header">
            {/* Header 1 - Title Login Borrow*/}
            <div className="header-1">
                <a href="#" className="logo">
                    <FaBook/> Library - THE GRAND
                </a>
                <form className="search-form">
                    <input type="search" placeholder="Search books..." id="search-box" value={searchTerm} onChange={(e)=> setSearchTerm(e.target.value)}/>
                    <label htmlFor="search-box"><FaSearch /></label>
                </form>
                <div className="icons">
                    {isLoggedIn ? (
                        <button onClick={handleLogout} className="logout-btn">
                            <FaSignInAlt /> Logout
                        </button>
                    ) : (
                        <Link to="/login">
                            <FaSignInAlt /> Login
                        </Link>
                    )}
                </div>
            </div>

            {/* Header 2 - Green Nav Bar */ }
            <div className="header-2">
            <nav className="nav-links">
                <li>
                    <Link to="/"><FaHome/>Dashboard</Link>
                </li>
                <li>
                    <Link to="/books"><FaBook/>Books</Link>
                </li>
                <li>
                    <Link to="/categories"><FaList/>Categories</Link>
                </li>
                <li>
                    <Link to="/reservations"><FaCalendarAlt/>Reservations</Link>
                </li>
                <li>
                    <Link to="/profile"><FaUser/>Profile</Link>
                </li>
            </nav>
            </div>
        </header>
    );  

}

export default Navbar;