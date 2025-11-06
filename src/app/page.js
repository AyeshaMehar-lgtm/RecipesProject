// import React from 'react'

// function page() {
//   return (
//     <div>page</div>
//   )
// }
"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import "./Recipes.css"; // styling file

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data.recipes);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching recipes:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="loading">Loading recipes...</h2>;
  }

  return (
    <div className="container">
      <h1 className="title">🍴 Delicious Recipes</h1>
      <div className="grid">
        {recipes.map((recipe) => (
          //  Card ko Link ke andar wrap kar diya
          <Link href={`/recipes/${recipe.id}`} key={recipe.id} className="card">
            <Image
              src={recipe.image}
              alt={recipe.name}
              width={300}
              height={200}
              className="recipe-img"
            />
            <h3>{recipe.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Recipes;
