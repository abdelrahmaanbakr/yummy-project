
async function getCategories() {
  try {
    let response = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
    let data = await response.json();

    displayCategories(data.categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
}

function displayCategories(categories) {
  let output = '';
  for (let cat of categories) {
    output += `
      <div class="col-sm-6 col-md-3 " >
        <div class="card-meals card-details "  data-category="${cat.strCategory}">
          <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}" class="w-100 rounded-3">
          <div class="title-h2 ">
          
            <h2 class=" h2-cat text-center py-2">${cat.strCategory}</h2>
             <p>${cat.strCategoryDescription.slice(0, 100)}...</p>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("rowCategory").innerHTML = output;
}

getCategories();


document.addEventListener('click', function (e) {
  const card = e.target.closest('.card-details');
  if (card && card.dataset.category) {
    const selectedCategory = card.dataset.category;
    localStorage.setItem('selectedCategory', selectedCategory);
    window.location.href = './category-details.html';
  }
});



