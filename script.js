// SELECT POPUP ELEMENTS

const popup = document.getElementById("image-popup");

const popupImage = document.getElementById("popup-image");

const imageDescription = document.getElementById("image-description");

const closeBtn = document.querySelector(".close-btn");

const nextBtn = document.querySelector(".next-btn");

const prevBtn = document.querySelector(".prev-btn");


// STORE THE CURRENT GALLERY

let currentGalleryImages = [];

let currentImageIndex = 0;


// SELECT ALL GALLERY IMAGES

const galleryImages = document.querySelectorAll(".gallery-image");


// OPEN IMAGE POPUP

galleryImages.forEach((image) => {

    image.addEventListener("click", function() {

        // Find the gallery containing the clicked image

        const galleryContainer = image.closest(".gallery-container");

        // Select only images in that gallery

        currentGalleryImages = galleryContainer.querySelectorAll(".gallery-image");

        // Find the position of the clicked image

        currentImageIndex = Array.from(currentGalleryImages).indexOf(image);

        // Display the selected image

        showImage();

        // Open popup

        popup.style.display = "flex";

    });

});


// DISPLAY IMAGE AND DESCRIPTION

function showImage() {

    const selectedImage = currentGalleryImages[currentImageIndex];

    popupImage.src = selectedImage.src;

    popupImage.alt = selectedImage.alt;

    imageDescription.textContent = selectedImage.dataset.description;

}


// NEXT IMAGE

nextBtn.addEventListener("click", function() {

    currentImageIndex++;

    if (currentImageIndex >= currentGalleryImages.length) {

        currentImageIndex = 0;

    }

    showImage();

});


// PREVIOUS IMAGE

prevBtn.addEventListener("click", function() {

    currentImageIndex--;

    if (currentImageIndex < 0) {

        currentImageIndex = currentGalleryImages.length - 1;

    }

    showImage();

});


// CLOSE POPUP

closeBtn.addEventListener("click", function() {

    popup.style.display = "none";

});

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

const feedback = document.getElementById("form-feedback");


contactForm.addEventListener("submit", function(event) {

    // Prevent the form from submitting immediately

    event.preventDefault();


    // GET VISITOR INFORMATION

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    // CHECK EMPTY FIELDS

    if (name === "" || email === "" || subject === "" || message === "") {

        feedback.textContent = "Please complete all fields.";

        feedback.style.color = "red";

        return;

    }


    // CHECK EMAIL FORMAT

    const emailInput = document.getElementById("email");

if (!emailInput.checkValidity()) {

    feedback.textContent = "Please enter a valid email address.";

    feedback.style.color = "red";

    return;

}


    // DISPLAY SUCCESS MESSAGE

    feedback.textContent = "Thank you! Your enquiry has been submitted successfully.";

    feedback.style.color = "green";


    // CLEAR FORM FIELDS

    contactForm.reset();

});

// RESPONSIVE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");


// OPEN AND CLOSE MENU

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});

// TOURIST ATTRACTION GALLERY NAVIGATION

const attractionCards = document.querySelector(".attraction-cards");
const exploreButtons = document.querySelectorAll(".explore-btn");
const attractionGalleries = document.querySelectorAll(".attraction-gallery");
const backButtons = document.querySelectorAll(".back-to-attractions");

// OPEN SELECTED ATTRACTION GALLERY

exploreButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const targetGallery = document.getElementById(button.dataset.target);

        // Hide the three attraction cards
        attractionCards.style.display = "none";

        // Hide all attraction galleries
        attractionGalleries.forEach(function(gallery) {
            gallery.classList.remove("active");
        });

        // Show the selected attraction gallery
        targetGallery.classList.add("active");

        // Scroll to the selected gallery
        targetGallery.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

// RETURN TO ATTRACTION CARDS

backButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Hide all attraction galleries
        attractionGalleries.forEach(function(gallery) {
            gallery.classList.remove("active");
        });

        // Show the attraction cards again
        attractionCards.style.display = "grid";

        // Return to the gallery section
        document.getElementById("gallery").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});
