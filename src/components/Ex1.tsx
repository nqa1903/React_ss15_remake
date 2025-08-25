import { Component } from 'react'

type InitialState = {
    email : string,
}

export default class Ex1 extends Component<{} , InitialState> {
    constructor(props:{}){
        super(props);
        this.state = {
            email : "",
        }
    }
    submitForm = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("email :" ,this.state.email);
    }
    handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            email : e.target.value
        })
    }
  render() {
    return (
      <div> 
        Bài 1:
        <form action="" onSubmit={this.submitForm}>
            <h3>Form</h3>
            <label htmlFor="">Email</label>
            <input type="text" placeholder='nva@gmail.com' onChange={this.handleChange}/>
            <button>Submit</button>
        </form>
      </div>
    )
  }
}
