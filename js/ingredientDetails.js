async function getIngredientDetails(){
    const ingredientDetails= localStorage.getItem('selectedIngredient')
    if(!ingredientDetails)return
    try{
        let response=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientDetails}`)
        let data= await response.json()
        displayIngredientDetails(data.meals)
    }
    catch(error){
    console.error('Error loading ingredient meals:', error);

    }
}

function displayIngredientDetails(meals){
    let output=''
    for(ingr of meals){
        output+=`
        <div class="col-sm-6 col-md-3">
        <div class="card-meals card-details" data-id="${ingr.idMeal}">
          <img src="${ingr.strMealThumb}" alt="${ingr.strMeal}" class="w-100 rounded-2">
          <div class="title">
            <h2 class="text-center py-2">${ingr.strMeal}</h2>
          </div>
        </div>
      </div>
        `
    }
  document.getElementById("ingredientDetailsData").innerHTML = output;

}
getIngredientDetails()