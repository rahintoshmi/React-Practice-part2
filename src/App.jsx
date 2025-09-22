import { Suspense } from 'react'
import './App.css'
import Batsman from './Batsman'
import Counter from './Counter'
import Users from './Users'
import Friends from './Friends'
import Posts from './Posts'
import Players from './Players'

function App() {
const fetchPosts=async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
}
const fetchPost= fetchPosts();
function handleClick(){
  alert("i am clicked!")
}
const handleClick3 = ()=>{
  alert(" I am click3")
}
const handleAdd = (num) => {
  const numAdd= num+5;
  alert(numAdd);
}
const fetchFreinds=async()=>{
  const freinds= await fetch("https://jsonplaceholder.typicode.com/users")
  return freinds.json();
}
const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users")
.then(res=> res.json())
const fetchPromise= fetchFreinds();
  return (
    <>
      <h3>Vite + React</h3>
      <Players></Players>
      <Suspense>
        <Posts fetchPost={fetchPost}></Posts>
      </Suspense>
      <Suspense fallback={<h3>Friends are coming...</h3>}>
        <Friends fetchPromise={fetchPromise}></Friends>
      </Suspense>
      <Suspense fallback={<h3>Users coming....</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>
      <Batsman>

      </Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2(){
        alert("I am clicked 2")
      }}>Click me 2</button>
      <button onClick={handleClick3}>CLick 3</button>
      <button onClick={()=>alert("click4")}>Click 4</button>
      <button onClick={()=> handleAdd(10)}>Click add 5</button>
    </>
  )
}

export default App
