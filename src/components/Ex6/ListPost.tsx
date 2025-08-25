import { Component } from 'react'
import DetailPost from './DetailPost'

type Post = {
    id:number,
    title:string,
    content:string,
    author:string,
}

type StateType = {
    posts : Post[],
}

export default class ListPost extends Component<{} , StateType> {
    constructor(props:{}){
        super(props);
        this.state = {
            posts : [
                {id:1 , title:"Tại sao nên học ReactJs" , content:"Học ReactJs để đi làm", author:"David"},
                {id:2 , title:"Props trong ReactJs" , content:"abv", author:"Linda"},
                {id:3 , title:"State trong ReactJs" , content:"abc", author:"David"},
            ]
        }
    }
  render() {
    return (
      <div>
        Bài 6:
        <h3>Danh sách bài viết</h3>
        {this.state.posts.map((item) => (
            <DetailPost key={item.id} post={item}></DetailPost> 
        ))}
      </div>
    )
  }
}
