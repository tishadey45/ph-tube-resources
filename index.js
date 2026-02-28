// alert("index is conected")
function loadCategories() {
  // fetch the data
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    //   convert promise to json
    .then((res) => res.json())
    // send data to displayCategories function
    .then((data) => displayCategories(data.categories));
}

function loadVideos() {
  // https://openapi.programming-hero.com/api/phero-tube/videos
  fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
    .then((res) => res.json())
    .then((data) => displayVideos(data.videos));
}

const loadCategoryVideos =(category_id) =>{
    // console.log(category_id);
    const url = `https://openapi.programming-hero.com/api/phero-tube/category/${category_id}`
    // console.log(url);
    fetch(url)
    .then((res)=> res.json())
    .then((data)=> displayVideos(data.category));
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
    categoryDiv.innerHTML = ` <button onclick="loadCategoryVideos(${cat.category_id})" class="btn btn-sm hover:bg-red-700 hover:text-white">${cat.category}</button>
`;
    // append the element
    categoryContainer.appendChild(categoryDiv);
  }
}
const displayVideos = (videos) => {
  // console.log(videos);
  const videoContainer = document.getElementById("video-container");
  videoContainer.innerHTML = "";
  videos.forEach((video) => {
    console.log(video);

    const videoCard = document.createElement("div");
    videoCard.innerHTML = `
         <div class="card bg-base-100">
  <figure class="relative">
    <img class="w-full h-37.5 object-cover" src= "${video.thumbnail}"
      alt="Shoes" />
      <span class="absolute bottom-2 right-2 bg-black text-white text-sm px-3 rounded">3hrs 56 min ago</span>
  </figure>
  <div class="flex gap-3 px-0 py-5">
   <div class="profile">
    <div class="avatar">
  <div class="ring-primary ring-offset-base-100 w-8 px-0 rounded-full ">
    <img src="${video.authors[0].profile_picture}" />
  </div>
</div>
   </div>
   <div class="intro">
    <h2 class="text-sm font-semibold ">shape of you</h2>
    <p class="text-sm text-gray-400 flex gap-1">${video.authors[0].profile_name}<img class="w-5 h-5" src="https://img.icons8.com/?size=96&id=98A4yZTt9abw&format=png" alt=""></p>
    <p class="text-sm text-gray-400 ">${video.others.views}views</p>
   </div>
    
    
  </div>
</div>
        `;
    videoContainer.appendChild(videoCard);
  });
};

loadCategories();
// loadVideos();
