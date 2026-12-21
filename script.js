
// =================================
// VISUAL MOMENTS - JAVASCRIPT
// =================================

// Select gallery elements
const items = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const caption = document.getElementById("image-caption");
const imageNumber = document.getElementById("image-number");
const visibleCount = document.getElementById("visible-count");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentImages = [];
let currentIndex = 0;
let previousFocus = null;


// =================================
// UPDATE VISIBLE IMAGE COUNT
// =================================

function updateCount() {

    const visibleImages = Array.from(items).filter(
        item => !item.classList.contains("hide")
    );

    visibleCount.textContent = visibleImages.length;

    return visibleImages;
}


// =================================
// OPEN LIGHTBOX
// =================================

function openLightbox(index) {

    currentImages = updateCount();

    currentIndex = currentImages.indexOf(items[index]);

    if (currentIndex < 0) return;

    previousFocus = document.activeElement;

    showImage();

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

    closeBtn.focus();
}


// =================================
// DISPLAY SELECTED IMAGE
// =================================

function showImage() {

    const item = currentImages[currentIndex];

    const img = item.querySelector("img");

    const title = item.querySelector("h3").textContent;

    lightboxImg.src = img.src;

    lightboxImg.alt = img.alt;

    caption.textContent = title;

    imageNumber.textContent =
        `${currentIndex + 1} / ${currentImages.length}`;

}


// =================================
// NEXT IMAGE
// =================================

function nextImage() {

    if (currentImages.length === 0) return;

    currentIndex =
        (currentIndex + 1) % currentImages.length;

    showImage();

}


// =================================
// PREVIOUS IMAGE
// =================================

function prevImage() {

    if (currentImages.length === 0) return;

    currentIndex =
        (currentIndex - 1 + currentImages.length)
        % currentImages.length;

    showImage();

}


// =================================
// CLOSE LIGHTBOX
// =================================

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

    lightboxImg.removeAttribute("src");

    if (previousFocus) {
        previousFocus.focus();
    }

}


// =================================
// GALLERY IMAGE CLICK
// =================================

items.forEach((item, index) => {

    item.addEventListener("click", () => {

        openLightbox(index);

    });

});


// =================================
// NAVIGATION BUTTONS
// =================================

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", prevImage);

closeBtn.addEventListener("click", closeLightbox);


// =================================
// CLICK OUTSIDE TO CLOSE
// =================================

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// =================================
// KEYBOARD NAVIGATION
// =================================

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {

        nextImage();

    }

    if (event.key === "ArrowLeft") {

        prevImage();

    }

    if (event.key === "Escape") {

        closeLightbox();

    }

});


// =================================
// CATEGORY FILTERS
// =================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Update active button

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");


        // Get selected category

        const category = button.dataset.filter;


        // Show matching images

        items.forEach(item => {

            const itemCategory = item.dataset.category;

            if (
                category === "all" ||
                category === itemCategory
            ) {

                item.classList.remove("hide");

            } else {

                item.classList.add("hide");

            }

        });


        // Update image count

        updateCount();

    });

});


// =================================
// IMAGE LOADING CHECK
// =================================

items.forEach(item => {

    const img = item.querySelector("img");

    img.addEventListener("error", () => {

        console.warn("Unable to load image:", img.src);

        item.classList.add("image-error");

    });

});


// =================================
// INITIALIZE GALLERY
// =================================

updateCount();

console.log("Visual Moments Gallery initialized successfully!");
