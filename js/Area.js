async function getArea() {
  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    let data = await response.json();
    displayArea(data.meals);
  } catch (error) {
    console.error("Error fetching areas:", error);
  }
}

function displayArea(areas) {
  let output = "";
  for (let area of areas) {
    output += `
        <div class="col-sm-6 col-md-3 " >
        <div class="card-meals card-details " data-area="${area.strArea}" >
    <li class=" text-center text-white "><i class="fa-solid fa-house-laptop fa-4x"></i></li>
            <h2 class="text-center py-2">${area.strArea}</h2>
        
        </div>
      </div>
        
        `;
  }
   document.getElementById("areaData").innerHTML = output;
}
getArea()


document.addEventListener('click',function(e){
  const card= e.target.closest('.card-details')
  if(card&& card.dataset.area){
    const selectedArea=card.dataset.area
    localStorage.setItem('selectedArea',selectedArea)
     window.location.href = ('./area-details.html');
  }
})

