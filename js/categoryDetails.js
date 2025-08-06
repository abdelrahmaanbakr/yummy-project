async function getCategoryMeals() {
  const category = localStorage.getItem('selectedCategory');
  if (!category) return;

  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    const data = await response.json();
    displayCategoryMeals(data.meals);
  } catch (error) {
    console.error('Error loading category meals:', error);
  }
}

function displayCategoryMeals(meals) {
  let output = '';
  for (let meal of meals) {
    output += `
      <div class="col-sm-6 col-md-3">
        <div class="card-meals card-details" data-id="${meal.idMeal}">
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-100 rounded-2">
          <div class="title">
            <h2 class="text-center py-2">${meal.strMeal}</h2>
          </div>
        </div>
      </div>
    `;
  }
  document.getElementById("categoryDetailsData").innerHTML = output;
}

getCategoryMeals();
