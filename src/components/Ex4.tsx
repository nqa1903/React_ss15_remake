import { Component } from 'react'

type InitialState = {
    range : string,
    tempRange : string,
}

export default class Ex4 extends Component<{} , InitialState> {
    constructor(props:{}){
        super(props);
        this.state = {
            range : "",
            tempRange : "",
        }
    }
    handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            tempRange : e.target.value,
        })
    }
    handleClick = (e:React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        this.setState({
            range : this.state.tempRange,
        })
    }
  render() {
    return (
      <div>
        Bài 4 :
        <form action="">
            <label htmlFor="">Tiến độ hoàn thành {this.state.range} %</label> <br />
            <input type="range" onChange={this.handleChange}/>
            <button onClick={this.handleClick}>Submit</button>
        </form>
      </div>
    )
  }
}
