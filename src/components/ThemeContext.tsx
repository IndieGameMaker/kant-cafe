import { createContext, useContext } from "react";

const UserNameContext = createContext("손님");

function Greeting() {
  const name = useContext(UserNameContext);
  return <p>안녕하세요, {name}님</p>;
}

function Header() {
  return (
    <header>
      <Greeting />
    </header>
  );
}

export function ContextExample() {
  return (
    <UserNameContext value="재현">
      <Header />
    </UserNameContext>
  );
}
