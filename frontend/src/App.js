import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");

  // NEW: product details view
  const [selected, setSelected] = useState(null);

  // LOAD PRODUCTS
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data || []))
      .catch(() => setProducts([]));
  }, []);

  // LOGIN
  const login = () => {
    if (!username) return alert("Enter username");
    setUser(username);
  };

  const logout = () => setUser(null);

  // CART
  const addToCart = (p) => {
    const exists = cart.find((x) => x._id === p._id);

    if (exists) {
      setCart(
        cart.map((x) =>
          x._id === p._id ? { ...x, qty: x.qty + 1 } : x
        )
      );
    } else {
      setCart([...cart, { ...p, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((x) => x._id !== id));
  };

  // WISHLIST
  const addToWishlist = (p) => {
    const exists = wishlist.find((x) => x._id === p._id);
    if (!exists) setWishlist([...wishlist, p]);
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((x) => x._id !== id));
  };

  // SAFE SEARCH
  const filtered = products.filter((p) =>
    (p?.name || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const total = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.qty || 0),
    0
  );

  // LOGIN SCREEN
  if (!user) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h1>🛒 Login</h1>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br /><br />

        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🛍️ My Store</h1>

      <button onClick={logout}>Logout</button>
      <h3>Welcome {user}</h3>

      {/* SEARCH */}
      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <hr />

      {/* PRODUCTS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px"
        }}
      >
        {filtered.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              position: "relative",
              background: "#fff"
            }}
          >
            {/* OFFER BADGE */}
            {p.offer && (
              <div
                style={{
                  position: "absolute",
                  top: 10,
                  left: 10,
                  background: "red",
                  color: "white",
                  padding: "3px 6px",
                  fontSize: "12px",
                  borderRadius: "5px"
                }}
              >
                {p.offer}% OFF
              </div>
            )}

            <img
              src={p.image}
              alt={p.name}
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "8px"
              }}
              onClick={() => setSelected(p)}
            />

            <h3>{p.name}</h3>

            {/* RATING */}
            <p>⭐ {p.rating || (Math.random() * 2 + 3).toFixed(1)} / 5</p>

            <p>₹{p.price}</p>

            <button onClick={() => addToCart(p)}>🛒 Add</button>
            <button onClick={() => addToWishlist(p)}>❤️</button>
          </div>
        ))}
      </div>

      {/* CART */}
      <h2>🛒 Cart (₹{total})</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((c) => (
        <div key={c._id}>
          {c.name} × {c.qty}
          <button onClick={() => removeFromCart(c._id)}>❌</button>
        </div>
      ))}

      {/* WISHLIST */}
      <h2>❤️ Wishlist</h2>

      {wishlist.length === 0 && <p>No wishlist items</p>}

      {wishlist.map((w) => (
        <div key={w._id}>
          {w.name}
          <button onClick={() => removeFromWishlist(w._id)}>❌</button>
        </div>
      ))}

      {/* PRODUCT DETAILS POPUP */}
      {selected && (
        <div
          style={{
            position: "fixed",
            top: 50,
            left: "50%",
            transform: "translateX(-50%)",
            background: "white",
            padding: 20,
            border: "1px solid #ccc",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)"
          }}
        >
          <h2>{selected.name}</h2>

          <img src={selected.image} style={{ width: 250 }} />

          <p>Price: ₹{selected.price}</p>

          <p>⭐ Rating: {selected.rating || 4.2} / 5</p>

          <p>🔥 Offer: {selected.offer || 0}% OFF</p>

          <button onClick={() => addToCart(selected)}>
            Add to Cart
          </button>

          <button onClick={() => setSelected(null)}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}