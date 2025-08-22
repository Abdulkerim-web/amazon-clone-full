import React from "react";
import { Routes, Route, Link } from "react-router-dom";

function Home() {
  return <h1>Welcome to Amazon Clone</h1>;
}

function Products() {
  return <h1>Products Page</h1>;
}

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/products">Products</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </div>
  );
}

export default App;