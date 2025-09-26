import { useState } from 'react'
import './css/App.css'
import Header from './Header'
import Post from './Post'
import posts from "./index.js"

export default function App() {
  
let [myposts, setmyposts] = useState(posts)


function handle(id){
 setmyposts(prev=>(
  prev.map(element=>(id === element.id ?{...element, liked: !element.liked} : element
))))

setmyposts(prev=>(
  prev.map(element=>(id === element.id && element.liked ?{...element, likes: element.likes +1} : element
))))

setmyposts(prev=>(
  prev.map(element=>(id === element.id && !element.liked ?{...element, likes: element.likes -1} : element
))))
 
console.log("lol")
}


 let newPosts= myposts.map(element=>(
    <Post
    name={element.name}
    username={element.username}
    location={element.location}
    avatar={element.avatar}
    post={element.post}
    comment={element.comment}
    likes={element.likes}
    liked={element.liked}
    id={element.id}
    lol={handle}
    />
  ))
  
  return(
    <>
    <Header />
    {newPosts}
    </>
  )
}
