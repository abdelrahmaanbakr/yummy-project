let searchByName= document.getElementById('search-name')

searchByName.addEventListener('input',async function(){
let name= searchByName.value.trim()
    if(name!==''){
        let response= await fetch (`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
        let data= await response.json();
        displayProduct(data.meals)
    }else{
 document.getElementById("contData").innerHTML = "Data Not Founded";
    }
})



let searchByLetter= document.getElementById('search-letter')

searchByLetter.addEventListener('input', async function(){
    let letter= searchByLetter.value.trim()
    if(letter!==''){
        let res= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${letter}`)
        let data= await res.json()
        displayProduct(data.meals)

    }else{
        document.getElementById('contData').innerHTML= 'Data Not Founded'
        }
})

function displayProduct(mealsList) {
  let cartoona = ``;

  if (!mealsList) {
    document.getElementById("contData").innerHTML = `<h3 class="text-danger" result is not found</h3>`;
    return;
  }

  for (let i = 0; i < mealsList.length; i++) {
    cartoona += `
      <div class="col-sm-6 col-md-4 col-lg-3 my-3">
        <div class="card-meals">
          <img src="${mealsList[i].strMealThumb}" alt="${mealsList[i].strMeal}" class="w-100 rounded-2">
          <div class="title text-center py-2">
            <h5>${mealsList[i].strMeal}</h5>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("contData").innerHTML = cartoona;
}
