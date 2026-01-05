const ItemCard = ({ item }) => {
  return (
    <div>
      <h3 className="item-name">{item.name}</h3>

      <div className="item-details">
        <div>
          <strong>Quantity:</strong> {item.quantity}
        </div>
        <div>
          <strong>Purpose:</strong> {item.purpose}
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
