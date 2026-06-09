import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
          style={{ width: 96, height: 96, borderRadius: "50%", marginBottom: 12 }}
        />

        <h1>Welcome</h1>
        <p className="muted">MERN Stack Developer</p>

        <hr style={{ margin: "18px 0", borderColor: "rgba(255,255,255,0.04)" }} />

        {profile ? (
          <div>
            <h3 style={{ color: "#9ee6b8", marginBottom: 12 }}>{profile.message}</h3>

            <div style={{ textAlign: "left", marginTop: 8 }}>
              <p>
                <strong>User ID:</strong>
                <br />
                {profile.user.id}
              </p>

              <p>
                <strong>Status:</strong>
                <br />
                Authenticated ✅
              </p>
            </div>

            <button
              className="btn"
              style={{ marginTop: 16, background: "linear-gradient(90deg,#e53935,#ef5350)" }}
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/login";
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <h3 className="muted">Loading Profile...</h3>
        )}
      </div>
    </div>
  );
}

export default Profile;