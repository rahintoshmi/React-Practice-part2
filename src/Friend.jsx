export default function Friend({friend}){
    const {name,email,username} = friend;
    return(
        <div className="card">
            <h3>Name:{name}</h3>
            <h3>Email: {email}</h3>
            <h3>Username:{username}</h3>

        </div>
    )
}