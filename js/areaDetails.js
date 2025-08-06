async function getareaDetails(){
    const areaDetails= localStorage.getItem('selectedArea')
    if(!areaDetails)return
    try{
        let response=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaDetails}`)
        let data= await response.json()
        displayAreaDetails(data.meals)
    }
    catch(error){
    console.error('Error loading areas meals:', error);

    }
}

function displayAreaDetails(meals){
    let output=''
    for(area of meals){
        output+=`<div class="col-sm-6 col-md-3">
        <div class="card-meals card-details" data-id="${area.idMeal}">
          <img src="${area.strMealThumb}" alt="${area.strMeal}" class="w-100 rounded-2">
          <div class="title">
            <h2 class="text-center py-2">${area.strMeal}</h2>
          </div>
        </div>
      </div>`
    }
  document.getElementById("areaDetailsData").innerHTML = output;

}
getareaDetails()