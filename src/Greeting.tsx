import React from "react";

/*
  Interface that defines the type of props
*/
interface GreetingProps {
  name: string; // name must be a string
}

/*
  Functional component written in TypeScript
*/
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
