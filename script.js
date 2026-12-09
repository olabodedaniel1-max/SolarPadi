const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach(function(question) {

    question.addEventListener("click", function() {

        const answer = question.nextElementSibling;
        const isOpen = answer.classList.contains("active");

        faqQuestions.forEach(function(otherQuestion) {
            const otherAnswer = otherQuestion.nextElementSibling;
            otherAnswer.classList.remove("active");
        });

        if (!isOpen) {
            answer.classList.add("active");
        }

    });

});

// PRODUCT CATEGORY NAVIGATION SCROLL EFFECT

const categoryNav = document.querySelector(
    ".productpage .product-category-nav"
);

if (categoryNav) {
    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", function () {
        const currentScrollY = window.scrollY;

        if (currentScrollY < 100) {
            categoryNav.classList.remove("hide-nav");
        } 
        else if (currentScrollY > lastScrollY) {
            categoryNav.classList.add("hide-nav");
        } 
        else {
            categoryNav.classList.remove("hide-nav");
        }

        lastScrollY = currentScrollY;
    });
}

// BACK TO PRODUCTS AUTO-HIDE

const backToProducts = document.querySelector(".back-to-products");

if (backToProducts) {
    let backLinkTimer;

    function showBackLink() {
        backToProducts.classList.remove("hidden");

        clearTimeout(backLinkTimer);

        backLinkTimer = setTimeout(function () {
            backToProducts.classList.add("hidden");
        }, 5000);
    }

    window.addEventListener("scroll", showBackLink);

    showBackLink();
}

// PRODUCT IMAGE GALLERY

const mainProductImage = document.querySelector(".main-product-image img");
const productThumbnails = document.querySelectorAll(".product-thumbnails img");

productThumbnails.forEach(function (thumbnail, index) {

    thumbnail.addEventListener("click", function () {

        mainProductImage.src = thumbnail.src;
        mainProductImage.alt = thumbnail.alt;

        productThumbnails.forEach(function (image) {
            image.classList.remove("active");
        });

        thumbnail.classList.add("active");

    });

});

// Highlight the first picture when the page opens

if (productThumbnails.length > 0) {
    productThumbnails[0].classList.add("active");
}


// SOLARPADI PRODUCT DETAILS SYSTEM

const productDetailsPage = document.querySelector(".product-details-page");

if (productDetailsPage) {

    // Get the product ID from the page URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id") || "solar-panel-550w";

    // Find the selected product in products-data.js
    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    if (selectedProduct) {

        // DISPLAY BASIC PRODUCT INFORMATION

        document.getElementById("product-name").textContent =
            selectedProduct.name;

        // DISPLAY PRODUCT PRICE AND PROMOTION

const productPrice = document.getElementById("product-price");

if (selectedProduct.onPromotion === true) {

    const oldPrice = Number(
        selectedProduct.originalPrice.replace(/[^\d]/g, "")
    );

    const newPrice = Number(
        selectedProduct.price.replace(/[^\d]/g, "")
    );

    const savings = oldPrice - newPrice;

    productPrice.innerHTML = `
        <div class="promotion-price">

            <div class="promotion-top">
                <span class="promotion-label">SPECIAL OFFER</span>
                <span class="original-price">${selectedProduct.originalPrice}</span>
            </div>

            <div class="promotion-bottom">
                <span class="price">${selectedProduct.price}</span>
                <span class="promotion-savings">
                    Save ₦${savings.toLocaleString("en-NG")}
                </span>
            </div>

        </div>
    `;

} else {

    productPrice.textContent = selectedProduct.price;

}

        const productAvailability = document.getElementById("product-availability");

productAvailability.textContent = selectedProduct.availability;

productAvailability.className = "availability " +
    selectedProduct.availability.toLowerCase().replace(/\s+/g, "-");

        document.getElementById("product-description").textContent =
            selectedProduct.description;

        document.getElementById("product-category").textContent =
            selectedProduct.category;

        document.getElementById("product-condition").textContent =
            selectedProduct.condition;

        document.getElementById("product-location").textContent =
            selectedProduct.location;

        document.getElementById("product-meta-availability").textContent =
            selectedProduct.availability;

        // DISPLAY FULL PRODUCT DESCRIPTION

        document.getElementById("full-product-description").textContent =
            selectedProduct.fullDescription;


        // DISPLAY SELLER INFORMATION

        const seller = selectedProduct.seller;

            // CONNECT BUYER TO SELLER THROUGH WHATSAPP

                const enquiryButton = document.getElementById("product-enquiry-button");

                enquiryButton.addEventListener("click", function() {

                    const productLink = "https://solarpadi-backend.onrender.com/share/" + encodeURIComponent(selectedProduct.id);

                    const message = "Hello SolarPadi, I am interested in this product: " +
                        selectedProduct.name +
                        ". Please connect me with the seller.\n\n" +
                        "Product link: " + productLink;

                    const encodedMessage = encodeURIComponent(message);

                const whatsappLink = "https://wa.me/2348142085747?text=" + encodedMessage;
                    window.open(whatsappLink, "_blank");

                });

        document.getElementById("seller-name").textContent =
            seller.name;

        document.getElementById("seller-location").textContent =
            seller.location;

        document.getElementById("seller-member-since").textContent =
            seller.memberSince;

        document.getElementById("seller-products-count").textContent =
            seller.productsListed;

        document.getElementById("seller-business-type").textContent =
            seller.businessType;

        // SHOW VERIFIED BADGE ONLY FOR VERIFIED SELLERS

        const sellerStatus = document.getElementById("seller-status");

        sellerStatus.style.display = seller.verified
            ? "inline-block"
            : "none";

                    // DISPLAY PRODUCT SPECIFICATIONS

        const specificationList = document.getElementById("specification-list");

        specificationList.innerHTML = "";

        for (const specification in selectedProduct.specifications) {

            const specificationItem = document.createElement("div");
            specificationItem.className = "specification-item";

            const specificationName = document.createElement("span");
            specificationName.textContent = specification;

            const specificationValue = document.createElement("strong");
            specificationValue.textContent =
                selectedProduct.specifications[specification];

            specificationItem.appendChild(specificationName);
            specificationItem.appendChild(specificationValue);

            specificationList.appendChild(specificationItem);
        }


                // DISPLAY PRODUCT FEATURES

        const featuresList = document.getElementById("product-features");

        featuresList.innerHTML = "";

        selectedProduct.features.forEach(function(feature) {

            const featureItem = document.createElement("li");

            featureItem.textContent = feature;

            featuresList.appendChild(featureItem);

        });


       
        // DISPLAY PRODUCT GALLERY (IMAGES + VIDEOS)

        const mainImage = document.getElementById("main-product-image");
        const mainVideo = document.getElementById("main-product-video");
        const mainVideoSource = document.getElementById("main-product-video-source");
        const thumbnailsContainer = document.getElementById("product-thumbnails");

        // Reset the gallery
        mainVideo.pause();
        mainVideo.style.display = "none";
        mainImage.style.display = "block";

        // Display the first product picture
        mainImage.src = selectedProduct.image;
        mainImage.alt = selectedProduct.name;

        // Clear old thumbnails
        thumbnailsContainer.innerHTML = "";

        // Prepare gallery items
        const galleryItems = [];

        // Add product pictures
        selectedProduct.gallery.forEach(function(imagePath) {
            galleryItems.push({
                type: "image",
                src: imagePath
            });
        });

        // Add product videos, if available
        if (selectedProduct.videos && selectedProduct.videos.length > 0) {

            selectedProduct.videos.forEach(function(videoPath) {
                galleryItems.push({
                    type: "video",
                    src: videoPath
                });
            });

        }

        // Create gallery thumbnails
        galleryItems.forEach(function(item, index) {

            const thumbnail = document.createElement("div");
            thumbnail.className = "gallery-thumbnail";

            if (item.type === "image") {

                const image = document.createElement("img");
                image.src = item.src;
                image.alt = selectedProduct.name + " View " + (index + 1);

                thumbnail.appendChild(image);

            } else {

                thumbnail.classList.add("video-thumbnail");

                const poster = selectedProduct.videoPosters &&
                            selectedProduct.videoPosters[galleryItems
                            .filter(function(g) {
                                return g.type === "video";
                            }).indexOf(item)];

                if (poster) {

                    thumbnail.style.backgroundImage = `url("${poster}")`;

                }

                thumbnail.innerHTML = `
                    <span class="video-play-icon">▶</span>
                `;

            }

            if (index === 0) {
                thumbnail.classList.add("active");
            }

            thumbnail.addEventListener("click", function() {

                // Remove active highlight
                thumbnailsContainer.querySelectorAll(".gallery-thumbnail")
                    .forEach(function(item) {
                        item.classList.remove("active");
                    });

                thumbnail.classList.add("active");

                if (item.type === "image") {

                    // Stop video and display picture
                    mainVideo.pause();
                    mainVideo.style.display = "none";

                    mainImage.style.display = "block";
                    mainImage.src = item.src;
                    mainImage.alt = selectedProduct.name;

                } else {

                    // Display video in the main gallery area
                    mainImage.style.display = "none";

                    mainVideo.style.display = "block";
                    mainVideoSource.src = item.src;

                    mainVideo.load();

                    mainVideo.play().catch(function(error) {
                        console.log("Video playback requires user interaction.", error);
                    });

                }

            });

            thumbnailsContainer.appendChild(thumbnail);

        });



        // DISPLAY CUSTOMER REVIEWS

        const reviewsSection = document.getElementById("customer-reviews");
        const reviewSummary = document.getElementById("review-summary");
        const reviewList = document.getElementById("review-list");

        const reviews = selectedProduct.reviews;

        if (reviews.length === 0) {

            reviewsSection.style.display = "none";

        } else {

            reviewsSection.style.display = "block";

            // Calculate average rating
            const totalRating = reviews.reduce(function(total, review) {
                return total + review.rating;
            }, 0);

            const averageRating = totalRating / reviews.length;

            // Display rating summary
            reviewSummary.innerHTML = `
                <h3>${averageRating.toFixed(1)} / 5</h3>
                <p>${"★".repeat(Math.round(averageRating))}</p>
                <span>Based on ${reviews.length} customer reviews</span>
            `;

            // Display individual reviews
            reviewList.innerHTML = "";

            reviews.forEach(function(review) {

                const reviewCard = document.createElement("div");
                reviewCard.className = "review-card";

                reviewCard.innerHTML = `
                    <div class="review-header">
                        <h4>${review.customerName}</h4>
                        <span>${"★".repeat(review.rating)}</span>
                    </div>
                    <p></p>
                    <small>${review.date}</small>
                `;

                reviewCard.querySelector("p").textContent = review.comment;

                reviewList.appendChild(reviewCard);

            });

        }


        // Allow buyers to click thumbnails
        thumbnailsContainer.addEventListener("click", function(event) {

            const thumbnail = event.target.closest("img");

            if (!thumbnail) {
                return;
            }

            mainImage.src = thumbnail.src;
            mainImage.alt = thumbnail.alt;

            thumbnailsContainer.querySelectorAll("img").forEach(function(image) {
                image.classList.remove("active");
            });

            thumbnail.classList.add("active");

        });



    } else {

        console.log("Product not found.");

    }

}


   
// AUTOMATIC PRODUCT CATALOGUE

if (typeof products !== "undefined") {

    const productCategories = document.querySelectorAll(".product-category");

    productCategories.forEach(function(categorySection) {

        const categoryTitle = categorySection.querySelector("h3");
        const productContainer = categorySection.querySelector(".product-container");

        if (!categoryTitle || !productContainer) return;

        const categoryName = categoryTitle.textContent.trim().toLowerCase();

        productContainer.innerHTML = "";

        products.forEach(function(product) {

            // Check if this is the Promotions section
            if (categoryName === "promotions") {
                if (product.onPromotion !== true) return;
            } else {
                if (product.category.toLowerCase() !== categoryName) return;
            }

            const card = document.createElement("div");
            card.className = "product-card";

            let priceDisplay = "";

            // Display promotion price where applicable
            if (product.onPromotion === true) {

                const oldPrice = Number(product.originalPrice.replace(/[^\d]/g, ""));
                const newPrice = Number(product.price.replace(/[^\d]/g, ""));
                const savings = oldPrice - newPrice;

                priceDisplay = `
                    <div class="promotion-price">

                        <div class="promotion-top">
                            <span class="promotion-label">SPECIAL OFFER</span>
                            <span class="original-price">${product.originalPrice}</span>
                        </div>

                        <div class="promotion-bottom">
                            <h4 class="price">${product.price}</h4>
                            <span class="promotion-savings">Save ₦${savings.toLocaleString("en-NG")}</span>
                        </div>

                    </div>
                `;

            } else {

                priceDisplay = `
                    <h4 class="price">${product.price}</h4>
                `;

            }

            // Special layout for Promotions only
            if (categoryName === "promotions") {

                card.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">

                    <div class="promotion-card-info">

                        <div class="promotion-info-left">

                            <h3>${product.name}</h3>

                            <p>${product.description}</p>

                            ${priceDisplay}

                        </div>

                        <div class="promotion-info-right">

                            <p class="availability ${product.availability.toLowerCase().replace(/\s+/g, "-")}">${product.availability}</p>

                            <a href="product-details.html?id=${product.id}" class="view-details-button">View Details</a>

                        </div>

                    </div>
                `;

            } else {

                card.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    ${priceDisplay}
                    <p class="availability ${product.availability.toLowerCase().replace(/\s+/g, "-")}">${product.availability}</p>
                    <a href="product-details.html?id=${product.id}" class="view-details-button">View Details</a>
                `;

            }

            productContainer.appendChild(card);

        });

    });

}


 // PROMOTIONS AUTOMATIC SLIDER

const promotionSlider = document.querySelector(
    ".promotions-section .promotion-slider"
);

const promotionContainer = document.querySelector(
    ".promotions-section .product-container"
);

if (promotionSlider && promotionContainer) {

    const previousArrow = promotionSlider.querySelector(
        ".promotion-prev"
    );

    const nextArrow = promotionSlider.querySelector(
        ".promotion-next"
    );

    let currentPromotion = 0;
    let promotionPaused = false;

    function getPromotionCards() {
        return promotionContainer.querySelectorAll(".product-card");
    }

    function goToPromotion(index) {

        const promotionCards = getPromotionCards();

        if (promotionCards.length === 0) return;

        if (index >= promotionCards.length) {
            index = 0;
        }

        if (index < 0) {
            index = promotionCards.length - 1;
        }

        currentPromotion = index;

        promotionContainer.scrollTo({
            left: currentPromotion * promotionContainer.clientWidth,
            behavior: "smooth"
        });
    }

    function slidePromotions() {

        if (promotionPaused) return;

        goToPromotion(currentPromotion + 1);
    }

    // AUTOMATIC SLIDING

    setInterval(slidePromotions, 5000);

    // LEFT ARROW

    if (previousArrow) {
        previousArrow.addEventListener("click", function() {
            goToPromotion(currentPromotion - 1);
        });
    }

    // RIGHT ARROW

    if (nextArrow) {
        nextArrow.addEventListener("click", function() {
            goToPromotion(currentPromotion + 1);
        });
    }

    // PAUSE WHEN MOUSE IS OVER THE SLIDER

    promotionSlider.addEventListener("mouseenter", function() {
        promotionPaused = true;
    });

    promotionSlider.addEventListener("mouseleave", function() {
        promotionPaused = false;
    });

    // PAUSE WHILE TOUCHING ON MOBILE

    promotionSlider.addEventListener("touchstart", function() {
        promotionPaused = true;
    });

    promotionSlider.addEventListener("touchend", function() {
        promotionPaused = false;
    });

    promotionSlider.addEventListener("touchcancel", function() {
        promotionPaused = false;
    });

}


// FINANCING COMING SOON POPUP

function showFinancingMessage() {
    document.getElementById("financing-popup").style.display = "flex";
}

function closeFinancingMessage() {
    document.getElementById("financing-popup").style.display = "none";
}

// HOMEPAGE FEATURED PRODUCTS

const featuredProductIds = [
    "zl-shidai-18-inch-solar-fan",
    "hisense-as09dk-1hp-inverter-ac",
    "jinko-550w-solar-panel",
    "bara-power-220ah-battery"
];

const featuredContainer = document.getElementById("featured-products-container");

if (featuredContainer) {

    featuredProductIds.forEach(function(productId) {

        const product = products.find(function(item) {
            return item.id === productId;
        });

        if (product) {

            const priceDisplay = product.onPromotion
                ? `<del>${product.originalPrice}</del> ${product.price}`
                : product.price;

            featuredContainer.innerHTML += `
                <a href="product-details.html?id=${product.id}" class="product-card-link">
                    <div class="product-card">
                        <img src="${product.image}" alt="${product.name}">
                        <h3>${product.name}</h3>
                        <h4 class="price">${priceDisplay}</h4>
                        <span class="product-details">View Details →</span>
                    </div>
                </a>
            `;
        }

    });

}