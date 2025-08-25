import React, { Component } from 'react'

type InitialState = {
    date : string,
    tempDate : string,
}

export default class Ex3 extends Component<{} , InitialState> {
    constructor(props:{}){
        super(props);
        this.state = {
            date : "",
            tempDate : "",
        }
    }
    handleChangeDate = (e:React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            tempDate : e.target.value,
        })
    }
    handleClickDate = (e:React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        this.setState({
            date : this.state.tempDate,
        })
    }
  render() {
    return (
      <div>
        Bài 3:
        <form action="">
            <label htmlFor="">Ngày sinh : {this.state.date}</label> <br />
            <input type="date" onChange={this.handleChangeDate}/>
            <button onClick={this.handleClickDate}>submit</button>
        </form>
      </div>
    )
  }
}
