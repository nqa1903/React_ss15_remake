import { Component } from 'react'

type InitialState = {
    time:Date,
}

export default class Ex7 extends Component<{} , InitialState> {
    timerId : any;
    constructor(props:{}){
        super(props);
        this.state = {
            time : new Date(),
        }
    }
    componentDidMount(): void {
        this.timerId = setInterval(() => {
            this.setState({
                time : new Date(),
            })
        } , 1000)
    }
    componentWillUnmount(): void {
        clearInterval(this.timerId);
    }
  render() {
    return (
      <div>
        Bai 7 :
        <p>Thời gian hiện tại : {this.state.time.toLocaleTimeString()}</p>
      </div>
    )
  }
}
