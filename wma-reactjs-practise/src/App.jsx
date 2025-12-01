import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Basic from './components/Lesson-01-Basics/Basic'
import Usestate from './components/Lesson-02-UseState/Usestate'

function App() {
    return (
        <Basic />
        <Usestate />
    )
}

export default App

// Basic Method
// function App() {

//   let [Name , setName] = useState("")
//   let [City , setCity] = useState("")

//   function handleUpdateName(e) {
//     setName(e.target.value)
//   }
//   function handleUpdateCity(e) {
//     setCity(e.target.value)
//   }


//   return(
//     <div>
//       Name : <input type="text" value={Name} onChange={handleUpdateName} className='border' />
//       <br /><br />
//       City : <input type="text" value={City} onChange={handleUpdateCity} className='border' />
//       <br /><br />
//       <p>Name: {Name}</p>
//       <p>City: {City}</p>

//     </div>
//   )

// }

// Normal Method
// function App() {

//   let [Name , setName] = useState("")
//   let [City , setCity] = useState("")

//   function handleUpdate(e) {

//     if (e.target.name === "name") setName(e.target.value)
//     else setCity(e.target.value)

//   }

//   return(
//     <div>
//       Name : <input type="text" value={Name} onChange={handleUpdate} name='name' className='border' />
//       <br /><br />
//       City : <input type="text" value={City} onChange={handleUpdate} name='city' className='border' />
//       <br /><br />

//       {
//         Name && City && (
//           <p>Name: {Name} , City: {City}</p>
//         )
//       }

//     </div>
//   )

// }

// Modern Method
// function App() {

//   let [user , setUser] = useState({
//     Name: "", 
//     City: "" 
//   })

//   function handleUpdate({target: {name , value}}) {

//     name === "name" ? setUser({...user , Name: value}) : setUser({...user , City: value})

//   }

//   return(
//     <div>
//       Name : <input type="text" value={user.Name} onChange={handleUpdate} name='name' className='border' />
//       <br /><br />
//       City : <input type="text" value={user.City} onChange={handleUpdate} name='city' className='border' />
//       <br /><br />

//       {
//         user.Name && user.City && (
//           <p>Name: {user.Name} , City: {user.City}</p>
//         )
//       }

//     </div>
//   )

// }

// export default App

// ---------------------------------

// function App() {

//   let [user , setUser] = useState({
//     Name: "", 
//     City: "" 
//   })

//   function handleUpdate({target: {name , value}}) {

//     name === "name" ? setUser({...user , Name: value}) : setUser({...user , City: value})

//   }

//   return(
//     <div>
//       Name : <input type="text" value={user.Name} onChange={handleUpdate} name='name' className='border' />
//       <br /><br />
//       City : <input type="text" value={user.City} onChange={handleUpdate} name='city' className='border' />
//       <br /><br />

//       {
//         user.Name && user.City && (
//           <p>Name: {user.Name} , City: {user.City}</p>
//         )
//       }

//     </div>
//   )

// }

// export default App

// ---------------------------

// function App() {

//   let [Name , setName] = useState("")
//   let [City , setCity] = useState("")

//   function handleUpdate({target: {name , value}}) {

//     name === "name" ? setName(value) : setCity(value)

//   }

//   return(
//     <div>
//       Name : <input type="text" value={Name} onChange={handleUpdate} name='name' className='border' />
//       <br /><br />
//       City : <input type="text" value={City} onChange={handleUpdate} name='city' className='border' />
//       <br /><br />

//       {
//         Name && City && (
//           <p>Name: {Name} , City: {City}</p>
//         )
//       }

//     </div>
//   )

// }

// export default App
