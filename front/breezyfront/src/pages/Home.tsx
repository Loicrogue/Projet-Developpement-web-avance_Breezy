// @ts-expect-error react
import React from "react";
import ListCardComponent from "../components/listCardComponent";

function Home() {
    
    return (
      <div>
        <h1>Nos Produits</h1>
          <ListCardComponent/>
      </div>
    );
  }

export default Home
