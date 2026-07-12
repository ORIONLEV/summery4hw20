import * as basicLightbox from 'basiclightbox';
import 'basiclightbox/dist/basicLightbox.min.css';

let instance = null


const URL = "https://pixabay.com/api/"
const API_KEY = "56145643-ed4d83a8d63320a320b20f6d0"

let search = ""
let limit = 12
let page = 1



async function getImages(search, page) {
    const response = await fetch(`${URL}?key=${API_KEY}&q=${search}&page=${page}&per_page=${limit}`);
    
    const data = await response.json();
    
    return data;
}

const formEl = document.querySelector(".search-form");
const galleryEl = document.querySelector(".gallery");


formEl.addEventListener("submit", async (e) => {
    e.preventDefault()
    search = e.currentTarget.elements.query.value

    const res = await getImages(search, page)

    await render(res.hits)

})



function render (array) {

    const item = array.map(({webformatURL, largeImageURL, likes, views, comments, downloads, tags }) => {
        return `<li class="photo-card">
  <img src="${webformatURL}" alt="${tags}" data-src="${largeImageURL}"/>
  <div class="stats">
    <p class="stats-item">
      <i class="material-icons">thumb_up</i>
      ${likes}
    </p>
    <p class="stats-item">
      <i class="material-icons">visibility</i>
      ${views}
    </p>
    <p class="stats-item">
      <i class="material-icons">comment</i>
      ${comments}
    </p>
    <p class="stats-item">
      <i class="material-icons">cloud_download</i>
      ${downloads}
    </p>
  </div>
</li>`

    }).join("")

    galleryEl.insertAdjacentHTML("beforeend", item)

}


const divEl = document.querySelector(".elements")

const observer = new IntersectionObserver((entry) => {
    entry.forEach( async(entry) => {

        if(e.isIntersecting && search !== "") {
            page += 1

              const res = await getImages(search, page)

                await render(res.hits)

        }

   }) 
},{
    rootMargin: "200px"
})

observer.observe(divEl)



galleryEl.addEventListener("click", (e) => {

    if(e.target.nodeName !== "IMG") {
        return
    }
    
    const largeImg = e.target.dataset.src


    instance = basicLightbox.create(`
    <div class="modal">
        <img src="${largeImg}" alt="#"/>
    </div>
`)

        instance.show()



 if(instance) {

window.addEventListener("keydown", closeModal)



}
})


if(!instance) {
    window.removeEventListener("keydown", (e) => closeModal(e))
}

 function closeModal(e) {

        if(e.key === "Escape") {
        instance.close()
        instance = null
    }

 }