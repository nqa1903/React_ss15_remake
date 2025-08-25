import { Component } from "react";

type InitialState = {
  color: string;
  tempColor: string;
};

export default class Ex2 extends Component<{}, InitialState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      color: "",
      tempColor: "",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ tempColor: e.target.value });
  };

  handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    this.setState({
      color: this.state.tempColor,
    });
  };

  render() {
    return (
      <div>
        Bài 2:
        <form>
          <h3>Color : {this.state.color}</h3>
          <label>Màu sắc </label>
          <input type="color" onChange={this.handleChange} />
          <button onClick={this.handleClick}>Submit</button>
        </form>
      </div>
    );
  }
}
