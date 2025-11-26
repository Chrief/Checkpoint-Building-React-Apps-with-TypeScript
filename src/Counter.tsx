import React, { Component } from "react";

/*
  Interface that defines the structure of the state
*/
interface CounterState {
  count: number; // count must be a number
}

/*
  Class component written in TypeScript
*/
class Counter extends Component<{}, CounterState> {
  // Initializing the component state
  state: CounterState = {
    count: 0,
  };

  // Method to increment the counter
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // Render method
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button
          className="btn btn-success"
          style={{ marginTop: "20px" }}
          onClick={this.increment}
        >
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;
