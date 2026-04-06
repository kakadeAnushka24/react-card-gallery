function Card({ name, desc }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{desc}</p>
    </div>
  );
}

export default Card;