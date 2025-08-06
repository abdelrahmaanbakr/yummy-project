

async function getMealDetails() {
  const mealId = localStorage.getItem("mealId");
  if (!mealId) return;

  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
    const data = await response.json();
    displayMeal(data.meals[0]);
  } catch (err) {
    console.error("Error fetching meal details:", err);
  }
}

function displayMeal(meal) {
  const container = document.getElementById("mealDetails");
  container.innerHTML = `
    <div class="col-md-4">
      <img src="${meal.strMealThumb}" class="w-100 rounded-3" alt="${meal.strMeal}" />
       <h2>${meal.strMeal}</h2>
    </div>
    <div class="col-md-8">
     <h2>Instructions: </h2>
     <p>${meal.strInstructions}</p>
      <h3> <span>Area : ${meal.strArea}</span></h3>
      <h3> <span>Category : ${meal.strCategory}</span></h3>
      <h3> Recipes :</h3>
      <ul class="list-unstyled d-flex g-3 flex-wrap ">
      <li class="alert alert-info m-2 p-2 text-white"> ${meal.strMeasure1}</li>
      <li class="alert alert-info m-2 p-2 text-white"> ${meal.strMeasure2}</li>
      <li class="alert alert-info m-2 p-2 text-white"> ${meal.strMeasure3}</li>
      </ul>
      <h3>Tag :</h3>
     
      <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger m-2"> YouTube</a>  
      <a href="${meal.strSource}" target="_blank" class="btn btn-danger"> Source</a> 
    </div>
  `;
}

getMealDetails();
