import { Component } from "react";

type InitialState = {
  count: number;
};

export default class Ex8 extends Component<{}, InitialState> {
  timerId: any;

  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  componentDidMount(): void {
    this.timerId = setInterval(() => {
      this.setState((prevState) => ({
        count: prevState.count === 10 ? 0 : prevState.count + 1,
      }));
    }, 1000);
  }

  componentWillUnmount(): void {
    clearInterval(this.timerId);
  }

  render() {
    return (
      <div>
        Bài 8:
        <p>Counter: {this.state.count}</p>
      </div>
    );
  }
}
