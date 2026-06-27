import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Recipes.css";

function Recipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get(
          "https://www.themealdb.com/api/json/v1/1/filter.php?c=Vegetarian"
        );

        // First 21 recipes
        const first21 = res.data.meals.slice(0, 21);

        // Get complete details for each recipe
        const details = await Promise.all(
          first21.map(async (meal) => {
            const detail = await axios.get(
              `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
            );

            return detail.data.meals[0];
          })
        );

        setRecipes(details);
      } catch (error) {
        console.log(error);
      }
    };

    fetchRecipes();
  }, []);

  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-5">
        Top 21 Vegetarian Recipes
      </h1>

      {recipes.map((meal) => (
        <div className="card recipe-card mb-5 shadow-lg" key={meal.idMeal}>
          <div className="row g-0">

            {/* Image */}
            <div className="col-lg-4">
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="recipe-image"
              />
            </div>

            {/* Details */}
            <div className="col-lg-8">
              <div className="card-body">

                <h2 className="fw-bold text-success">
                  {meal.strMeal}
                </h2>

                <div className="row mt-3">

                  <div className="col-md-6">
                    <p><strong> Category:</strong> {meal.strCategory}</p>
                    <p><strong> Cuisine:</strong> {meal.strArea}</p>
                    <p><strong> Type:</strong> Vegetarian</p>
                  </div>

                  <div className="col-md-6">
                    <p><strong> Cook Time:</strong> 30-45 Minutes</p>
                    <p><strong> Difficulty:</strong> Easy</p>
                    <p><strong> Servings:</strong> 4</p>
                  </div>

                </div>

                <hr />

                <div className="row">

                  {/* Ingredients */}
                  <div className="col-md-5">
                    <h4 className="text-success">
                      Ingredients
                    </h4>

                    <ul>
                      {[...Array(20)].map((_, i) => {
                        const ingredient = meal[`strIngredient${i + 1}`];
                        const measure = meal[`strMeasure${i + 1}`];

                        return ingredient && ingredient.trim() !== "" ? (
                          <li key={i}>
                            {measure} {ingredient}
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>

                  {/* Instructions */}
                  <div className="col-md-7">
                    <h4 className="text-primary">
                      Instructions
                    </h4>

                    <div className="instruction-box">
                      {meal.strInstructions}
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}

export default Recipes;