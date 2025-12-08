import { useState } from "react";

export const PostForm = () => {

    const [post, setPost] = useState({
        userId: '',
        title: '',
        body: ''
    });
    
    const submitHandler = (event) => {
        event.preventDefault();
        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify({
                title: post.title,
                body: post.body,
                userId: post.userId,
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then((response) => response.json())
            .then((json) => console.log(json));
    }

    return (
        <div>
            <form onSubmit={submitHandler}>
                <div>
                    <input type="text" placeholder="User ID" value={post.userId} onChange={event => setPost({...post, userId: event.target.value})}/>
                </div>
                <div>
                    <input type="text" placeholder="Title" value={post.title} onChange={event => setPost({...post, title: event.target.value})}/>
                </div>
                <div>
                    <input type="text" placeholder="Body" value={post.body} onChange={event => setPost({...post, body: event.target.value})}/>
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}