import './App.css'
import Batsman from './Batsman'
import Counter from './Counter'

function App() {
  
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
  return (
    <>
      <h3>Vite + React</h3>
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
