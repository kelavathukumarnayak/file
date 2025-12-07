import "./Home.css";
import { Footer } from "../../components";
import logo from "../../assets/ExtensryNBg.png";
import { useBrowser } from "../../context/browser-context";

export const Home = () => {
  const { name, browserDispatch } = useBrowser();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length > 0) {
      localStorage.setItem("userName", trimmed);
    }
  };

  return (
    <div className="home-container d-flex direction-column align-center gap">
      <div className="logo-container">
        <img className="logo logo-props" src={logo} alt="logo" />
      </div>

      <div className="user-name-continer">
        <h1 className="heading-1 main-heading">Hello what's your name??</h1>

        <input
  value={name}
  onChange={(e) =>
    browserDispatch({
      type: "USER_NAME",
      payload: e.target.value
    })
  }
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      localStorage.setItem("userName", name.trim());
    }
  }}
  required
  className="input form-input"
  placeholder="Type your name and press Enter"
/>

      </div>

      <Footer />
    </div>
  );
};
