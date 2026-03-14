// import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


//-------------------------------(Fetch the API)----------------------------------------------------------------------------------------------

 import React,{useEffect, useState} from 'react'
const App = ()=>{
  let [data, setData] = useState ([])
  let [inc, setInc] = useState(0)
useEffect(()=>{
  fetchData()
},[])

  async function fetchData(){
    let response = await fetch("https://jsonplaceholder.typicode.com/users")
    let result = await response.json()
    setData(result)
    // console.log("Manish")
  }
  // fetchData()
  return(
    <>
    {console.log("Html Print")}
    <h1>{inc}</h1>
    <button onClick={()=>setInc (inc+1)}>Increment</button>
    <ol>{
        data.map(item => <li>{item.name}</li>)
}</ol>
    </>
  )
}
export default App;

//------------------------------------------------------------------------------------------------------------------------------
//(single sourse of thruth) state value are same and usesate name is same same are vice versa.

// import { useState, useEffect } from 'react'

// const App = () => {
//   const [name, setName] = useState("")
//   const [data, setData] = u`seState("")`

//   function capture(event){
//     setName(event.target.value)
//   }
// function fullName(){
//   setData(name)
// }
 
//   return (
//     <>
//       <h1>Hello:{data}</h1>                                          

//       <input type="text" placeholder='Enter your name' onChange={capture} />
//       {/* <input type="text" placeholder='Enter your name' onChange={capture}  value="name"/> */} 
//       <br /><br />

//       <button onClick={fullName}>Click me</button>
//     </>
//   )
// }

// export default App


