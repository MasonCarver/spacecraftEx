import { useState } from "react";

const ItemForm = ({ addItem }) => {
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    purpose: "",
    terms: false,
  });

  const [errors, setErrors] = useState({
    name: false,
    quantity: false,
    purpose: false,
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: false,
    }));
  };

  const validate = () => {
    const newErrors = {
      name: formData.name.trim() === "",
      quantity: formData.quantity.trim() === "",
      purpose: formData.purpose.trim() === "",
      terms: formData.terms === false,
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    addItem({
      name: formData.name.trim(),
      quantity: Number(formData.quantity),
      purpose: formData.purpose.trim(),
    });

    setFormData({
      name: "",
      quantity: "",
      purpose: "",
      terms: false,
    });

    setErrors({
      name: false,
      quantity: false,
      purpose: false,
      terms: false,
    });
  };

  return (
    <div>
      <h2>Add an item to the inventory</h2>

      <form className="item-form" onSubmit={handleSubmit}>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="name"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? "invalid" : ""}
        />
        <input
          type="text"
          id="quantity"
          name="quantity"
          placeholder="quantity"
          value={formData.quantity}
          onChange={handleChange}
          className={errors.quantity ? "invalid" : ""}
        />
        <textarea
          id="purpose"
          name="purpose"
          placeholder="purpose"
          value={formData.purpose}
          onChange={handleChange}
          className={errors.purpose ? "invalid" : ""}
        />

        <div className={`form-row ${errors.terms ? "invalid" : ""}`}>
          <input
            type="checkbox"
            id="terms"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
          />
          <label htmlFor="terms">Agree to Terms</label>
        </div>

        <div className="form-actions">
          <button className="btn-add" type="submit">
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default ItemForm;
