function App(){
    function Click(){
        console.log('Button Clicked');
    }
    return(
        <div>
            <button onClick={Click}>CLICK ME</button>
            <h2>Akarsh Nehra </h2>
        </div>
    )
   
}

export default App;