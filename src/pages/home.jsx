import data from "../data";
import Card from "../components/card";

function Home() {
  return (
    <div>
      <h2>Home Page 🏠</h2>

      <div className="card-container">
        {data.map((item) => (
          <Card key={item.id} name={item.name} desc={item.desc} />
        ))}
      </div>
    </div>
  );
}

export default Home;