import Card from "./components/Card"

const App = () => {
  return (
    <div className="parent">
      <Card 
        name="akarsh" 
        age={18} 
        img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpBokJaztNUTdZwAle_0OXAj4D58BjsZzEw&s" 
      />

      <Card 
        name="utkarsh" 
        age={16} 
        img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5s2a-DfHe12cJvb0L2Bjoc-T7VAmMgFn4GA&s" 
      />
    </div>
  )
}

export default App