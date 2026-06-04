function Card({company,isHiring}) {

  return (
    <div>
      <h2>{company}</h2>

      <h3>
        {isHiring ? "Hiring" : "Closed"}
      </h3>
    </div>
  );
}

export default Card;