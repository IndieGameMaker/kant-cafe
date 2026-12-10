import { createContext, useContext } from "react";

// 1. Context 생성
const UserNameContext = createContext("손님");

function Greeting() {
  const name = useContext(UserNameContext);
  return <p>안녕하세요, {name}님</p>;
}

export function ContextExample() {
  return (
    <UserNameContext value="김칸트">
      <Greeting />
    </UserNameContext>
  );
}
