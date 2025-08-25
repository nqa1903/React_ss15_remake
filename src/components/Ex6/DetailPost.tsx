import { Component } from 'react'

type Post = {
    id:number,
    title:string,
    content:string,
    author:string,
}

type PropsType = {
    post : Post,
}

export default class DetailPost extends Component<PropsType> {
  render() {
    const {id , title , content , author} = this.props.post;
    return (
      <div>
        <p>Id : {id}</p>
        <p>Title : {title}</p>
        <p>Content : {content}</p>
        <p>Author : {author}</p>
        <hr />
      </div>
    )
  }
}
