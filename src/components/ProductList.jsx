import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";
import { Link } from "react-router-dom";
import { useState } from "react";

const plants = {
  Indoor: [
    { id: 1, name: "Money Plant", price: 100 },
    { id: 2, name: "Snake Plant", price: 120 }
  ],
  Outdoor: [
    { id: 3, name: "Rose", price: 80 },
    { id: 4, name: "Jasmine", price: 90 }
  ],
  Medicinal: [
    { id: 5, name: "Tulsi", price: 50 },
    { id: 6, name: "Aloe Vera", price: 70 }
  ]
};

function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);
  const [added, setAdded] = useState({});

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAdd = (plant) => {
    dispatch(addItem(plant));
    setAdded({ ...added, [plant.id]: true });
  };

  return (
    <div>
      {/* Navbar */}
      <nav style={{ padding: "10px", background: "#e8f5e9" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/plants">Plants</Link> |{" "}
        <Link to="/cart">Cart ({totalItems})</Link>
      </nav>

      <h2>Our Plants</h2>

      {Object.keys(plants).map(category => (
        <div key={category}>
          <h3>{category}</h3>

          {plants[category].map(plant => (
            <div key={plant.id} style={{ marginBottom: "10px" }}>
              <p>
                {plant.name} - ₹{plant.price}
              </p>
              <button
                onClick={() => handleAdd(plant)}
                disabled={added[plant.id]}
              >
                {added[plant.id] ? "Added" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default ProductList;
