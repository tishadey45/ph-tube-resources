// alert("index is conected")
function loadCategories() {
  // fetch the data
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    //   convert promise to json
    .then((res) => res.json())
    // send data to displayCategories function
    .then((data) => displayCategories(data.categories));
}
function displayCategories(categories) {
  // console.log(categories);
  // get the container
  const categoryContainer = document.getElementById("category-container");
  // loop operation on array of objects
  for (let cat of categories) {
    // console.log(category);
    //    create element
    const categoryDiv = document.createElement("div");
    categoryDiv.innerHTML = ` <button class="btn btn-sm hover:bg-red-700 hover:text-white">${cat.category}</button>
`;
// append the element
    categoryContainer.appendChild(categoryDiv);
  }

  
}
loadCategories();
