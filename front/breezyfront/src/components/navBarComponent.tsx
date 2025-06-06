// @ts-expect-error react
import React from "react";

import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <Link to="/" style={{ marginRight: '1rem' }}>Accueil</Link>
      <Link to="/cart">Panier</Link>
    </nav>
  );
}

export default Navbar;
