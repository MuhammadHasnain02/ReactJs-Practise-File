import Profile from "./Profile"

function Basic() {

    // =-=-=-=-=-=-<<< 📚 Lesson 1: JSX, Components & Props Deeply >>>-=-=-=-=-=-=-=-=-=-=

    // --------<<< 🔹 1. JSX (JavaScript XML) kya hota hai? >>>-----------

    // 1. React me hum HTML jesa code likhte hain JavaScript ke andar — usi ko JSX kehte hain
    // return <h1>Hello, ReactJs</h1>

    // 2. Ek hi parent element return karna hota hai
    // ❌ Wrong
    // return (
    //     <h1>Hello</h1>
    //     <p>World</p>
    // )

    // ✅ Correct
    // return (
    //     <div>
    //         <h1>Hello</h1>
    //         <p>World</p>
    //     </div>
    // )

    // 3. class → className likhna hota hai
    // return <div className="box"></div>

    // 4. JS values {} curly braces me likhte hain
    // const name = "Hasnain";
    // return <h2>Hello {name}</h2>

    // 5. JSX me expressions chalte hain, statements nahi
    // ✅ Allowed
    // return <p>{5 + 10}</p>

    // ❌ Not allowed
    // return {if(true){console.log("Hi")}}

    // --------<<< 🔹 2. Components kya hotay hain? >>>-----------
    // React ka sabse important part hota hai Component.
    // Ek component basically ek function hota hai jo UI (HTML JSX) return karta hai.
    
    // function Welcome() {
    //     return <h1>Welcome to React Components 👋</h1>
    // }
    // export default Welcome;

    // Ab aap isko kahin bhi import kar sakte ho aur reuse kar sakte ho:

    // import Welcome from './Welcome'
    // function App() {
    //     return (
    //         <div>
    //         <Welcome />
    //         </div>
    //     )
    // }

    // Ye hoti hai reusability — React ka main power.

    // --------<<< 🔹 3. Props kya hotay hain (Component ke andar data bhejna) >>>-----------
    // Props ka full form: Properties
    // Ye basically ek object hota hai jisme parent component se child component ko data pass hota hai.

    // 🧩 Example:

    // Parent component (App.jsx):
    // import Welcome from './Welcome'

    // function App() {
    // return (
    //     <div>
    //     <Welcome name="Hasnain" age="22" />
    //     <Welcome name="Ali" age="25" />
    //     </div>
    // )
    // }

    // export default App;

    // Child component (Welcome.jsx):
    // function Welcome(props) {
    //     return (
    //         <h2>Hello {props.name}! Your age is {props.age}.</h2>
    //     )
    // }

    // Output:
    // Hello Hasnain! Your age is 22.
    // Hello Ali! Your age is 25.

    // Props ko destructuring se likhna (cleaner way)
    // Instead of writing props.name, hum direct destructuring kar sakte hain 👇

    // function Welcome({ name, age }) {
    //     return <h2>Hello {name}! Your age is {age}.</h2>
    // }

    // Ab code short aur clean lagta hai

    // --------<<< 🔹 5. Components ke types >>>-----------

    // Type
    // 1. Functional Components > function App() {} > Modern React — hooks use karte hain
    // 2. Class Components > class App extends React.Component {} > Old version — rarely used now

    // --------<<< 🧩 Mini Practice Task >>>-----------

    // 1. Create a component named Profile.jsx
    // 2. Pass props like: <Profile name="ali" city="Karachi" skill="React.js" />
    // 3. Output me likho: Hello, I'm Hasnain from Karachi and I love React.js!

    // Task Completed
    // return <Profile name={"Ali"} city={"karachi"} skill={"React.js"} />


    // =-=-=-<<< 📚 Lesson 2: useState Hook (React State Management Basics) >>>-=-=-=-=-=-=
    
    // --------<<< 🔹 1. useState kya hota hai? >>>-----------
    // useState() ek React Hook hai jo functional component ke andar data (state) ko store aur update karne ke liye use hota hai.








    
}


export default Basic
