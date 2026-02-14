import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

const Navbar = () => {
  const { theme, setTheme } = useContext(UserContext);
  console.log(theme);
  const handleChecked = (e) => {
    console.log(e.target.value);
  };
  const handleChange = (e) => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
    console.log(e.target.value);
  };
  return (
    <div
      style={{
        height: "80px",
        backgroundColor: "orange",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h3>Navber</h3>
      <div>
        <label htmlFor="mode">Drak mode</label>
        <input
          type="checkbox"
          name="mode"
          onChange={handleChange}
          checked={theme === "dark"}
        />
      </div>
    </div>
  );
};

export default Navbar;
