import { useState } from 'react'
import "./css/Post.css"
export default function Post(props) {
    
    let newicon = props.liked ? "heart.png" : "icon-heart.png"

return(

    <main>
<div className='info'>
        <img className='avatar post-avatar' src={props.avatar} />
<div>       
        <p className='bold'>{props.name}</p>
        <p>{props.location}</p>
</div>         
</div>
        <img className='post-img' src={props.post}/>

<div className='reactions'>        
        <img className='react' src={newicon} onClick={()=>props.lol(props.id)} />
        <img className='react' src="icon-comment.png" />
        <img className='react' src="icon-dm.png" />
</div>      
<div className='likes'>
        <p className='bold'>{props.likes} likes</p>
        <p><span className='bold'>{props.username} </span>{props.comment}</p>
</div>        
    </main>

  )
}

