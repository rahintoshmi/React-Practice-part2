import { use } from "react"

export default function Friends({fetchPromise}){
    const freinds = use(fetchPromise);
    return (
        <div className="card">
            <h3>Friends:{freinds.length}</h3>
        </div>
    )
}