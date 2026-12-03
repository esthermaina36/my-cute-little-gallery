

const photos = [
    {
        name: "Flower 1",
        category: "flowers",
        src: "images/flowers/flower1.jpg"
    },
    {
        name: "Flower 2",
        category: "flowers",
        src: "images/flowers/flower2.jpg"
    },
    {
        name: "Itundu",
        category: "waterfalls",
        src: "images/Waterfalls/ItunduFall.jpg"
    },
    {
        name: "Ndomboche",
        category: "waterfalls",
        src: "images/Waterfalls/Ndomboche.jpg"
    },
     {
        name: "Chaka",
        category: "waterfalls",
        src: "images/Waterfalls/Chaka.jpg"
    },
     {
        name: "Kagumo",
        category: "waterfalls",
        src: "images/Waterfalls/Kagumo.jpg"
    },
     {
        name: "Muruguru",
        category: "waterfalls",
        src: "images/Waterfalls/Muruguru.jpg"
    },
     {
        name: "Njine",
        category: "waterfalls",
        src: "images/Waterfalls/Njine.jpg"
    },
     {
        name: "Nyamari",
        category: "waterfalls",
        src: "images/Waterfalls/Nyamari.jpg"
    },
     {
        name: "Othaya",
        category: "waterfalls",
        src: "images/Waterfalls/Othaya.jpeg"
    },
     {
        name: "Vickis",
        category: "waterfalls",
        src: "images/Waterfalls/Vickis.jpeg"
    },
     {
        name: "Wamagana",
        category: "waterfalls",
        src: "images/Waterfalls/Wamagana.jpg"
    },
     {
        name: "Zaina",
        category: "waterfalls",
        src: "images/Waterfalls/Zaina.jpg"
    },
     {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/20260516_110100.jpg"
    },
     {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/20260802_103150.jpg"
    },
    {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/20260711_114207.jpg"
    },
     {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower47.jpeg"
    },
     {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower39.jpg"
    },
    {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower38.jpg"
    },
    {
        name: "Sun1",
        category: "sunsets",
        src: "Images/Sunsets/sun1.jpeg"
    },
     {
        name: "Sun2",
        category: "sunsets",
        src: "Images/Sunsets/sun2.jpeg"
    },
     {
        name: "Sun3",
        category: "Sunsets",
        src: "Images/Sunsets/sun3.jpeg"
    },
     {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/20260115_111617.jpg"
    },
    {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower58.jpeg"
    },
    {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower56.jpeg"
    },
     {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower51.jpeg"
    },
    {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower14.jpg"
    },
     {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower15.jpg"
    },
     {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower18.jpg"
    },
      {
        name: "Flower",
        category: "flowers",
        src: "Images/flowers/flower23.jpg"
    },
    {
        name: "nature",
        category: "nature",
        src: "Images/Nature/flower53.jpeg"
    },
     {
        name: "HeroImage",
        category: "nature",
        src: "Images/Nature/HeroImage.jpg"
    },
     
];


const gallery = document.getElementById("gallery");
const searchBtn = document.getElementById("searchBtn");
const categoryDropdown = document.getElementById("categoryDropdown");
const categoryOptions = document.querySelectorAll(".category-option");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const photoName = document.getElementById("photoName");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");


let currentPhotoList = [];
let currentIndex = 0;

const photosPerPage = 12;
let currentPage = 1;

const pagination = document.getElementById("pagination");
const prevPageBtn = document.getElementById("prevPage");
const nextPageBtn = document.getElementById("nextPage");
const pageNumbers = document.getElementById("pageNumbers");



function displayPhotos(photoList) {
    gallery.innerHTML = "";
    currentPhotoList = photoList;

    const totalPages = Math.ceil(photoList.length / photosPerPage);

    if (photoList.length === 0) {
        gallery.textContent = "No photographs in this category yet.";
        pagination.style.display = "none";
        return;
    }

    pagination.style.display = "flex";

    const startIndex = (currentPage - 1) * photosPerPage;
    const endIndex = startIndex + photosPerPage;

    const photosToDisplay = photoList.slice(startIndex, endIndex);

    photosToDisplay.forEach((photo, index) => {
        const image = document.createElement("img");
        image.src = photo.src;
        image.alt = photo.name;

        image.addEventListener("click", () => {
            openLightbox(startIndex + index);
        });

        gallery.appendChild(image);
    });

    pageNumbers.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement("button");
        pageButton.textContent = i;

        if (i === currentPage) {
            pageButton.classList.add("active");
        }

        pageButton.addEventListener("click", () => {
            currentPage = i;
            displayPhotos(currentPhotoList);
        });

        pageNumbers.appendChild(pageButton);
    }

    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;
}
    prevPageBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        displayPhotos(currentPhotoList);
    }
});

nextPageBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(currentPhotoList.length / photosPerPage);

    if (currentPage < totalPages) {
        currentPage++;
        displayPhotos(currentPhotoList);
    }
});
searchBtn.addEventListener("click", () => {
    categoryDropdown.classList.toggle("show");
});


const shuffledPhotos = [...photos].sort(() => Math.random() - 0.5);


displayPhotos(shuffledPhotos);

categoryOptions.forEach(option => {

    option.addEventListener("click", () => {

        const selectedCategory = option.dataset.category;
        currentPage = 1;

        const filteredPhotos = photos.filter(photo => {
            return photo.category === selectedCategory;
        });

        displayPhotos(filteredPhotos);

        categoryDropdown.classList.remove("show");

    });

});


function openLightbox(index) {

    currentIndex = index;

    const photo = currentPhotoList[currentIndex];

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.name;
    photoName.textContent = photo.name;

    lightbox.classList.add("active");

}


function closeLightbox() {

    lightbox.classList.remove("active");

}


function showNextPhoto() {

    currentIndex++;

    if (currentIndex >= currentPhotoList.length) {
        currentIndex = 0;
    }

    openLightbox(currentIndex);

}


function showPreviousPhoto() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentPhotoList.length - 1;
    }

    openLightbox(currentIndex);

}


closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", showNextPhoto);

prevBtn.addEventListener("click", showPreviousPhoto);


lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        showNextPhoto();
    }

    if (event.key === "ArrowLeft") {
        showPreviousPhoto();
    }

});