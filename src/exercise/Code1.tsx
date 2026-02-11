import React from "react";

type GreetingProps= {
  name: string;
}// Define the props type for the Greeting component

const Greeting = ({ name }:GreetingProps) => { // Destructure the name prop and specify its type
return <div>Hello, {name}!</div>;
 };

export default Greeting;