import { use } from "react"
import Post from "./Post";

export default function Posts({fetchPost}){
    const posts = use(fetchPost);
    return(
        <div className="card">
            <h3>All Post are here</h3>
            {
                posts.map(post=><Post key={post.id} post={post}></Post>)
            }
        </div>
    )
}