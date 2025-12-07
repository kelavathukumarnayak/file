import { useState, useEffect } from 'react';
import './App.css';
import { Home, Task } from "./pages";
import { images } from "./db";
import { useBrowser } from "./context/browser-context";

function App() {
  const { name } = useBrowser();

  const [backgroundImage, setBackgroundImage] = useState("");

  useEffect(() => {
    const bgImage = images[Math.floor(Math.random() * images.length)].image;
    setBackgroundImage(bgImage);
  }, []);

  return (
    <div
      className='app'
      style={{ backgroundImage: `url("${backgroundImage}")` }}
    >
      {name ? <Task /> : <Home />}
    </div>
  );
}

export default App;
