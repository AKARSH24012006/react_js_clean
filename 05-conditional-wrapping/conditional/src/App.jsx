import Card from "./components/Card";

function App() {

  const companies = [
    {
      company:"Google",
      isHiring:true
    },
    {
      company:"Amazon",
      isHiring:false
    }
  ];

  return (
    <div>
      {
        companies.map((company,index) => (
          <Card
            key={index}
            company={company.company}
            isHiring={company.isHiring}
          />
        ))
      }
    </div>
  );
}

export default App;