async function getIngredient() {
  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    let data = await response.json();
    displayIngredient(data.meals);
  } catch (error) {
    document.getElementById('ingrdientsData').innerHTML = `Not found data`;
  }
}

function displayIngredient(ingredients) {
  let output = '';
  for (let i=0; i<20;i++) {
    output += `
      <div class="col-sm-6 col-md-3">
        <div class="card-meals card-details" data-ingredient=${ingredients[i].strIngredient
        }>
          <li class="text-center text-white"><i class="fa-solid fa-drumstick-bite fa-4x"></i></li>
          <h2 class="text-center py-2">${ingredients[i].strIngredient}</h2>
          <p>${ingredients[i].strDescription?.split(" ").slice(0, 20).join(" ") || "No description available."}</p>
        </div>
      </div>
    `;
  }
  document.getElementById('ingrdientsData').innerHTML = output;
}

getIngredient();

document.addEventListener('click',function(e){
const card= e.target.closest('.card-details')
if(card&& card.dataset.ingredient){
  const selectedIngredient=card.dataset.ingredient
  localStorage.setItem('selectedIngredient',selectedIngredient)
  window.location.href=`./ingredient-details.html`
}
})
