import ItemCard from "./ItemCard";
import ItemAction from "./ItemAction";

const InventoryDisplay = ({ inventory, deleteItem }) => {
  return (
    <div className="inventory">
      {inventory.map((item) => (
        <div key={item.id} className="item-card">
          <ItemCard item={item} />
          <ItemAction id={item.id} deleteItem={deleteItem} />
        </div>
      ))}
    </div>
  );
};

export default InventoryDisplay;
