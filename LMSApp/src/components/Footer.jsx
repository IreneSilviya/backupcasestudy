import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <h2>The Grand Library</h2>

            <p>
                "A library is not a luxury, but one of the necessities of life."
            </p>

            <div className="footer-links">
                <a href="#">Dashboard</a>
                <a href="#">Books</a>
                <a href="#">Categories</a>
                <a href="#">Profile</a>
            </div>

            <hr />

            <small>
                © 2026 The Grand Library • Library Management System
            </small>

        </footer>
    );
}

export default Footer;