let toggleBtn =document.getElementById('toggle-button')
let bar =document.getElementById('toggle-btn')
let fullBtn =document.getElementById('full-nav')
let xIcon =document.getElementById('x')
let cardDetails =document.querySelector('.card-details')




let mealsList=[]

toggleBtn.addEventListener('click', function(){
    
 if( fullBtn.classList.toggle('active')) {
   bar.classList.add('d-none')
    xIcon.classList.remove('d-none') 
 } else{
      bar.classList.remove('d-none')
    xIcon.classList.add('d-none') 
 }
    
})

 

async function getMeal() {
  try {
    const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    const finalData = await response.json();

    mealsList = finalData.meals; // صح كده

    displayProduct();
  } catch (error) {
    console.error('Error fetching Meals:', error);
  }
}

getMeal(); 

function displayProduct() {
  let cartoona = ``;

  for (let i = 0; i < mealsList.length; i++) {
    cartoona += `
      <div class="col-sm-6 col-md-3 " >
        <div class="card-meals card-details " data-id="${mealsList[i].idMeal}">
          <img src="${mealsList[i].strMealThumb}" alt="${mealsList[i].strMeal}" class="w-100 rounded-2">
          <div class="title">
            <h2 class="text-center py-2">${mealsList[i].strMeal}</h2>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("rowData").innerHTML = cartoona;
}

document.addEventListener("click", function (e) {
  const card = e.target.closest('.card-details');
  if (card) {
    const mealId = card.getAttribute('data-id');
    localStorage.setItem('mealId', mealId); // حفظ الـ ID في localStorage
    window.location.href = './card-details.html'; // الانتقال للصفحة
  }
});
