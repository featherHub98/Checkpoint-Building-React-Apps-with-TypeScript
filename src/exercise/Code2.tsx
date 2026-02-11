import React, { Component } from 'react'; 

interface CounterState {
 count: number;
}// Define the state interface for the Counter component

class Counter extends Component<Record<string, never>,CounterState> { // Using Record<string, never> for props since there are no props
state = {
 count: 0
 }; 
 increment = () => {
this.setState((prevState) => ({ count: prevState.count + 1 }));
}; 
render() { 
return ( <div> 
<p>Count: {this.state.count}</p> 
<button onClick={this.increment}>Increment</button> 
</div> );// react automatically adds a ; to return if alone on a line.
 }
 } 
export default Counter;
