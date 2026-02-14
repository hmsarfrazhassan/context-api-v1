import React from "react";
import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

const Profile = () => {
  const { user, setUser } = useContext(UserContext);
  return (
    <div>
      <p>Welcome {user}</p>

      <button className="" onClick={() => setUser("Sarfraz Hassan")}>
        Add user
      </button>
    </div>
  );
};

export default Profile;
