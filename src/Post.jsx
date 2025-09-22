export default function Post({post}){
    const {title,body}=post;
    return(
        <div className="card">
            <h3>Titile:{title}

            </h3>
            <h3>Body:{body}</h3>
        </div>
    )
}