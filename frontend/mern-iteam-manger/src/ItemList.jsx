import { deleteItem } from "./api";

export default function ItemList({ items, onRefresh }) {
  const handleDelete = async (id) => {
    await deleteItem(id);
    onRefresh();
  };

  return (
    <div>
      <h2>Items</h2>

      {items.length === 0 ? (
        <p style={{ color: "#666" }}>No items yet. Add one above!</p>
      ) : (
        items.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              padding: "1rem",
              marginBottom: "1rem",
              borderRadius: "4px",
              backgroundColor: "#f9f9f9",
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: "0.5rem" }}>{item.name}</h3>
            <p style={{ marginBottom: "0.5rem", color: "#666" }}>{item.description}</p>
            <p style={{ marginBottom: "1rem" }}>
              <strong>Price: ${item.price}</strong>
            </p>

            <button 
              onClick={() => handleDelete(item._id)}
              style={{ 
                padding: "0.5rem 1rem", 
                backgroundColor: "#dc3545", 
                color: "white", 
                border: "none", 
                borderRadius: "4px", 
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}
