import { useState } from "react";
import { restaurants } from "./data/data.js";
import RestaurantsContainer from "./components/RestaurantsContainer.jsx";

function App() {
  const [restaurantState, setRestaurants] = useState([]);
  const getRestaurants = async () => {
    const res = await fetch("http://localhost:3000/restaurants");
    const data = await res.json();
    setRestaurants(data);
  };
  return (
    <div className="App">
      <RestaurantsContainer restaurants={restaurantState} />
      <button onClick={getRestaurants}>Fetch Restraunts</button>
    </div>
  );
}

export default App;
