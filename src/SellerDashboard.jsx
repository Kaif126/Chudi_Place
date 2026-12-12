
import React from "react";

function SellerDashboard({
  seller,
  products,
  orders,
  onAddProduct,
  onBack,
  onDeleteProduct,
  onEditProduct,
}) {
  const [editingProduct, setEditingProduct] = React.useState(null);

  const sellerProducts = products.filter(
    (product) => product.seller === seller.shopName
  );

  const sellerOrders = orders.filter((order) =>
  order.items.some(
    (item) => item.seller === seller.shopName
  )
);

const totalSales = sellerOrders.reduce((total, order) => {
  const sellerOrderTotal = order.items.reduce((sum, item) => {
    if (item.seller === seller.shopName) {
      return sum + item.price * (item.quantity || 1);
    }

    return sum;
  }, 0);

  return total + sellerOrderTotal;
}, 0);

  return (
    <div className="seller-dashboard">
      <button type="button" onClick={onBack}>
        ← Back to Chudi
      </button>

      <h1>Welcome, {seller.fullName}!</h1>
      <h2>{seller.shopName}</h2>

      <div className="seller-dashboard-stats">
  <div className="seller-stat-card">
    <h3>Total Products</h3>
    <p>{sellerProducts.length}</p>
  </div>

  <div className="seller-stat-card">
    <h3>Total Orders</h3>
    <p>{sellerOrders.length}</p>
  </div>

  <div className="seller-stat-card">
    <h3>Total Sales</h3>
    <p>₹{totalSales.toLocaleString("en-IN")}</p>
  </div>
</div>

      <h2>Your Products</h2>

      {sellerProducts.length === 0 ? (
        <p>You haven't listed any products yet.</p>
      ) : (
        
<div className="seller-product-grid">
  {sellerProducts.map((product) => (
    <article className="seller-product-card" key={product.id}>
      <div className="seller-product-image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="seller-image-placeholder">
            Product image
          </div>
        )}
      </div>

      <div className="seller-product-info">
        <p className="seller-product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="seller-product-price">
          ₹{product.price.toLocaleString("en-IN")}
        </p>
      </div>

      <div className="seller-product-actions">
        <button
          type="button"
          className="seller-edit-btn"
          onClick={() => setEditingProduct(product)}
        >
          Edit Product
        </button>

        <button
          type="button"
          className="seller-delete-btn"
          onClick={() => onDeleteProduct(product.id)}
        >
          Delete Product
        </button>
      </div>

      {editingProduct?.id === product.id && (
        <form
          className="edit-product-form"
          onSubmit={(event) => {
            event.preventDefault();
            onEditProduct(editingProduct);
            setEditingProduct(null);
          }}
        >
          <h3>Edit Product</h3>

          <input
            type="text"
            value={editingProduct.name}
            onChange={(event) =>
              setEditingProduct({
                ...editingProduct,
                name: event.target.value,
              })
            }
            placeholder="Product name"
            required
          />

          <input
            type="text"
            value={editingProduct.category}
            onChange={(event) =>
              setEditingProduct({
                ...editingProduct,
                category: event.target.value,
              })
            }
            placeholder="Category"
            required
          />

          <input
            type="number"
            min="1"
            value={editingProduct.price}
            onChange={(event) =>
              setEditingProduct({
                ...editingProduct,
                price: Number(event.target.value),
              })
            }
            placeholder="Price"
            required
          />

          <input
            type="url"
            value={editingProduct.image || ""}
            onChange={(event) =>
              setEditingProduct({
                ...editingProduct,
                image: event.target.value,
              })
            }
            placeholder="Product image URL (optional)"
          />

          <button type="submit">Save Changes</button>

          <button
            type="button"
            onClick={() => setEditingProduct(null)}
          >
            Cancel
          </button>
        </form>
      )}
    </article>
  ))}
</div>

      )}

      <button type="button" onClick={onAddProduct}>
        Add New Product
      </button>
    </div>
  );
}

export default SellerDashboard;
