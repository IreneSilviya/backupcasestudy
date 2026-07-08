import Navbar from "../../components/Navbar";
import "./Profile.css";

function Profile() {
  return (
    <>

      <section className="profile-page">

        <h1>Library Membership</h1>

        <p className="profile-subtitle">
          Every reader carries a story. This is yours.
        </p>

        <div className="member-card">

          <div className="profile-avatar">
            👤
          </div>

          <h2>Amara</h2>

          <p>Member Since: 2026</p>

          <div className="member-stats">

            <div>
              <h3>15</h3>
              <span>Books Borrowed</span>
            </div>

            <div>
              <h3>4</h3>
              <span>Reservations</span>
            </div>

            <div>
              <h3>12</h3>
              <span>Books Read</span>
            </div>

          </div>

          <button>Edit Membership</button>

        </div>

      </section>
    </>
  );
}

export default Profile;