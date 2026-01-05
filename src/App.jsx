import { useState } from "react";
import ItemForm from "./ItemForm";
import InventoryDisplay from "./InventoryDisplay";
import "./App.css";

function App() {
  const [inventory, setInventory] = useState([]);

  const addItem = (newItem) => {
    setInventory((prev) => [{ ...newItem, id: Date.now() }, ...prev]);
  };

  const deleteItem = (id) => {
    setInventory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="spacecraft-builder">
      <h1>Spacecraft Builder</h1>

      <ItemForm addItem={addItem} />

      <h2>Inventory</h2>
      <InventoryDisplay inventory={inventory} deleteItem={deleteItem} />
    </div>
  );
}

export default App;
