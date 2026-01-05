const ItemAction = ({ id, deleteItem }) => {
  return (
    <div className="item-action">
      <button className="btn-delete" onClick={() => deleteItem(id)}>
        Delete
      </button>
    </div>
  );
};

export default ItemAction;
