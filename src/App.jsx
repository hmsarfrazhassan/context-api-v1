import { useContext } from "react";
import "./App.css";
import Profile from "./components/Profile";
import { UserContext } from "./contexts/UserContext";
import Navbar from "./components/Navbar";

function App() {
  const { theme } = useContext(UserContext);
  return (
    <div
      style={
        theme === "light"
          ? { backgroundColor: "white", color: "black" }
          : { backgroundColor: "#000000", color: "#ffffff" }
      }
    >
      <Navbar />
      <Profile />
    </div>
  );
}

export default App;
