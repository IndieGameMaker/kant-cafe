import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // 이름
  // 취미
  // 기술 스택
  return (
    <div>
      <h2>김칸트</h2>
      <p>먹방보기</p>
      <p>자바스크립트</p>
      <p>Database</p>
      <p>React</p>
    </div>
  );
}

export default App;
