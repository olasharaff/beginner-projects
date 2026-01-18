import React from 'react'
import UseFetch from './UseFetch'

function Meal() {
    const [meals] = UseFetch(
      "https://www.themealdb.com/api/json/v1/1/filter.php?c=seafood",
    );
    
   
    
    const mealItem = meals.map(({strMeal, strMealThumb, idMeal})=> {
        return (
          <section className="card" key={idMeal}>
            <img src={strMealThumb} alt={strMeal} />
            <section className="content">
              <p>{strMeal}</p>
              <p>#{idMeal}</p>
            </section>
          </section>
        );
    })
  return <div className="items-container">{mealItem}</div>;
}

export default Meal