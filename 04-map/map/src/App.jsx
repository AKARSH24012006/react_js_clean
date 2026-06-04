import Card from "./components/Card";

function App() {

  const jobs = [
    {
      company:"Google",
      role:"Frontend Developer"
    },
    {
      company:"Microsoft",
      role:"Backend Developer"
    },
    {
      company:"Apple",
      role:"UI Designer"
    }
  ];

  return (
    <div>
      {
        jobs.map((job,index) => (
          <Card
            key={index}
            company={job.company}
            role={job.role}
          />
        ))
      }
    </div>
  );
}

export default App;



// function App() {

//   const products = [
//     {
//       name:"Laptop",
//       price:50000
//     },
//     {
//       name:"Mobile",
//       price:25000
//     }
//   ];

//   return (
//     <div>
//       {
//         products.map((product,index) => (
//           <div key={index}>
//             <h2>{product.name}</h2>
//             <h3>₹{product.price}</h3>
//           </div>
//         ))
//       }
//     </div>
//   );
// }

// export default App;


// function App() {

//   const numbers = [1,2,3,4,5];

//   return (
//     <div>
//       {
//         numbers.map((num,index) => (
//           <h2 key={index}>
//             Square = {num * num}
//           </h2>
//         ))
//       }
//     </div>
//   );
// }

// export default App;