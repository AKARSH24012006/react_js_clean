// import React from 'react'
// import Card from './component/card'

// const App = () => {
//   return (
//     <div>
//       <div classname = 'card'>
//         <h1> hello again ! </h1>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, ex.</p>
//       </div>
//       {Card()}
//     </div>
//   )
// }

// export default App


import Card from './component/card';
import Navbar from './component/navbar';

const App = () => {
  return (
    <div>
      <Card />
      <Card />
      <Navbar />
    </div>
  );
};

export default App;
