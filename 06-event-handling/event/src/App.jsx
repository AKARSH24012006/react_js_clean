// function App() {

//   function handleClick() {
    //use console.log if you want it to print in the browser's console
//     alert("Hello Akarsh");
//   }

//   return (
//     <button onClick={handleClick}>
//       Click Me
//     </button>
//   );
// }

// export default App;

function App(){
    function Click(name){
        alert(`${name} clicked!`);
    }
    return(
        <div>
            <button onClick={()=>Click('Google')}>Google</button>
            <button onClick={()=>Click('Amazon')}>Amazon</button>
            <button onClick={()=>Click('Microsoft')}>Microsoft</button>
        </div>
    )
}

export default App;