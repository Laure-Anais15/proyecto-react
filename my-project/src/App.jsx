import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h1>Laure-Anaïs</h1>
        <h2>Perich</h2>

        <h3>My hobbies:</h3>
        <ul>
          <li>Reading</li>
          <li>Cooking</li>
          <li>Traveling</li>
          <li>Foreign languages</li>
        </ul>

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP4-0mfwTDpczlKj9iZtKLejzFSP-SbbkMaQ&s"
          className="photo"
          alt="cat photo"
        />

        <p>
          Visit our webpage:
          <a href="https://nodejs.org/" target="_blank">
            Node
          </a>
        </p>
      </div>
    </>
  );
}

export default App;
