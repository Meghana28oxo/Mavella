const products = [
    {
        id: 1,
        name: "Love Note Crop Tee",
        price: 599,
        category: "Crop Tops",
        image: "images/love-note-crop-tee-model-hq.png"
    },
    {
        id: 2,
        name: "Classic T-Shirt",
        price: 599,
        category: "T-Shirts",
        image: "images/T-shirt.png"
    },
    {
        id: 3,
        name: "Stylish Top",
        price: 599,
        category: "Tops",
        image: "images/tops.png"
    },
    {
        id: 4,
        name: "Mavella Hoodie",
        price: 1199,
        category: "Hoodies",
        image: "images/Hoddie.png"
    },
    {
        id: 5,
        name: "Mavella Sweatshirt",
        price: 999,
        category: "Sweatshirts",
        image: "images/mavella-sweatshirt-model-hq.png"
    },
    {
    id: 6,
    name: "Mavella St. Moritz Polo Tee",
    price: 599,
    category: "Tops",
    image: "images/mavella-st-moritz-polo-tee.png"
},
{
    id: 7,
    name: "Mavella Poppy Bloom Polo Tee",
    price: 599,
    category: "Tops",
    image: "images/mavella-poppy-bloom-polo-tee-model-hq.png"
},
{
    id: 8,
    name: "Mavella Heartbeat Crop Tee",
    price: 599,
    category: "Crop Tops",
    image: "images/mavella-heartbeat-crop-tee-model-hq.png"
},
{
    id: 9,
    name: "Mavella What?! Raglan Tee",
    price: 599,
    category: "T-Shirts",
    image: "images/mavella-what-raglan-tee-model-hq.png"
},
 {
    id: 10,
    name: "Mavella Cherry Blossom Tee",
    price: 599,
    category: "T-Shirts",
    image: "images/mavella-cherry-blossom-tee-model-hq.png"
},
{
    id:11,
    name: "Mavella Make a Wish Tee",
    price : 399,
    category: "T-shirts",
    image:"images/mavella-1111-tee-model-hq.png"
},
{
    id:12,
    name :"Mavella Amor Raglan Tee",
    price:399,
    category:"T-shirts",
    image: "images/mavella-love-yourself-raglan-tee-model-hq.png"
},
{
    id:13,
    name :"Mavella Berrylicious Tank Top",
    price:299,
    category:"Tank Top",
    image:"images/mavella-strawberry-tank-top-model-hq.png"
},
{
    id:14,
    name : "Mavella Starstruck Tank Top",
    price :300,
    category:"Tank Top",
    image:"images/mavella-starry-night-tank-top-model-hq.png",
},
{
    id:15,
    name : "Mavella Navy Muse TankTop",
    price:300,
    category:"Tank top",
    image : "images/mavella-navy-contrast-racer-tank-model-hq.png",

},
{   
    id:16,
    name :"Mavella Coastal Stripe TankTop",
    price:300,
    category:"Tank Top",
    image:"images/mavella-nautical-stripe-tank-top-model-hq.png",
},
{
    id:17,
    name : "Mavella Berry Crush oversize",
    price: 300,
    category:"Oversize shirt",
    image:"images/mavella-strawberry-print-oversized-tee-model-hq.png",

},
{
    id:18,
    name : "Mavella Tangerine Swirl oversized t-shirt",
    price:499,
    category:"oversized shirt",
    image:"images/mavella-orange-swirl-oversized-tee-model-hq.png",
},
{
    id:19,
    name : "Mavella Honey Bear Oversized Tee",
    price: 300,
    category:"oversized shirt",
    image:"images/mavella-yellow-bear-tee-model-hq.png"
},
{
    id:20,
    name : "Mavella New Chapter Oversized Tee",
    price : 299,
    category: "oversized shirt",
    image:"images/mavella-new-day-new-chapter-tee-model-hq.png"
},
{
    id:21,
    name : "Mavella Midnight Checkered Sweatshirt",
    price:499,
    category:"sweatshirt",
    image:"images/mavella-navy-checkerboard-sweatshirt-model-hq.png",
},
{
    id:22,
    name : "Mavella Midnight Polka Sweatshirt 🖤🤍",
    price : 499,
    category : "sweatshirt",
    image : "images/mavella-black-polka-dot-sweatshirt-model-hq.png",
},
{
    id : 23,
    name : "Mavella Monochrome Stripe Knit Sweater",
    price : 499,
    category:"swart shirt",
    image:"images/mavella-monochrome-stripe-knit-sweater-front-flatlay-hq.png",
},
{
    id:24,
    name :"Mavella Allstar Zip Polo Tee",
    price : 500,
    category:"T-shirt",
    image:"images/mavella-black-white-star-zip-polo-front-flatlay-hq.png.png"
},
{
    id:25,
    name : "Black Plaid Double-Breasted Coat Dress 🖤",
    price :2000,
    category:"outwear dress",
    image:"images/mavella-black-plaid-coat-dress-paris.png"
},
{
    id:26,
    name : "Midnight Velvet Flare Dress 🖤",
    price:3000,
    category:"outwear",
    image:"images/mavella-black-velvet-high-neck-flared-cuff-dress-model.png",
},
{
    id:27,
    name : "Burgundy Bow-Tie Halter Dress 🍷",
    price : 3000,
    category : "outwear dress",
    image:"images/mavella-burgundy-halter-white-skirt-model.png",
},
{
    id:28,
    name :"Midnight Star Tulle Dress ✨",
    price: 1499,
    category:"outwear dress",
    image:"images/mavella-navy-starry-tulle-dress-model.png",
},
{
    id:29,
    name : "Celestial Pearl Noir Jumpsuit ✨",
    price :1500,
    category:"outwear dress",
    image:"images/mavella-black-pearl-starry-wide-leg-jumpsuit-model-hq.png",
},
{
    id:30,
    name :"Frosted Snowflake Fairy Set ❄️",
    price:1500,
    category:"outwear dress",
    image:"images/Frosted_Snowflake_Fairy_Set_HD.png"
},
{
    id:31,
    name : "Mavella Starlit Noir High-Low Gown 🖤",
    price:1500,
    category:"outwear dress",
    image:"images/Mavella_Starlit_Gown_Front_View_HD.png",
},
{
    id:32,
    name :"Ruby Bow Ruffle Mini Dress ❤️",
    price:2000,
    category:"outwear dress",
    image:"images/Mavella_Burgundy_Bow_Mini_Dress_Front_View_HD.png",
},
{
    id:33,
    name :"Blue Butterfly Dream Maxi Dress",
    price:550,
    category:"dresses",
    image:"images/blue-butterfly-maxi-dress.png"
},
{
    id:34,
    name : "Blooming Meadow Maxi Dress",
    price :600,
    category:"dresses",
    image:"images/mavella-floral-garden-maxi-dress-front.png"
},
{
    id:35,
    name:"Sunshine Meadow Maxi Dress 🌼",
    price:400,
    category:"dresses",
    image:"images/mavella-sunshine-floral-maxi-dress-model-hq.png",
},
{
    id:36,
    name :"Midnight Elegance Tiered Maxi Dress 🖤",
    price:350,
    category:"dresses",
    image:"images/mavella-black-halter-tiered-maxi-dress-model-hq.png",
},
{
    id:37,
    name :"Ivory Blossom Ruffle Maxi Dress 🤍",
    price:400,
    category:"dresses",
    image:"images/mavella-ivory-ruffle-smocked-maxi-dress-model-hq.png",
},
{
    id:38,
    name:"Blossom Serenity Maxi Set",
    price:500,
    category:"dresses",
    image:"images/mavella-blossom-serenity-maxi-set-main.png",
},
{
    id:39,
    name :"Rosé Ruffle Mermaid Gown",
    price:500,
    category:"dresses",
    image:"images/mavella-rose-ruffle-mermaid-gown-hero.png"
},
{
    id:40,
    name:"Sunlit Muse Tulle Gown",
    price:600,
    category:"dresses",
    image:"images/mavella-sunlit-muse-tulle-gown-front.png",
},
{
    id:41,
    name :"Sunset Crochet Beach Set",
    price:800,
    category:"swimwear",
    image:"images/mavella-sunset-crochet-beach-set-hero.png",
},
{
    id:42,
    name : "Bow Chic Co-ord Set",
    price:600,
    category:"swimwear",
    image:"images/mavella-bow-chic-top-ruffle-skirt-hero.png",
},
{
    id:43,
    name:"Noiré Halter Swim Dress",
    price:400,
    category:"swimwear",
    image:"images/mavella-black-halter-swim-dress-hero.png",
},
{
    id:44,
    name:"Coastal Contrast Romper 🖤🤍",
    price:600,
    category:"swimwear",
    image:"images/mavella-bow-chic-coord-set-front-side-back.png",
},
{
    id:45,
    name :"Starfish Charm Halter Swim Dress",
    price:400,
    category:"swimwear",
    image:"images/mavella-starfish-halter-swim-dress-model-hq.png",
},
{
    id:46,
    name:"Blush Belle Ruched Swim Dress",
    price:300,
    category:"swimwear",
    image:"images/mavella-blush-pink-ruched-halter-swim-dress-model-hq.png"
},
{
    id:47,
    name:"Navy Sailor Halter Swim Dress 💙",
    price:400,
    category:"swimwear",
    image:"images/mavella-navy-sailor-halter-swim-dress-model.png",
},
{
    id:48,
    name:"Mocha Muse One-Shoulder Swim Dress",
    price:800,
    category:"swimwear",
    image:"images/mavella-mocha-muse-one-shoulder-swim-dress-model.png",
},
{
    id:49,
    name:"Noir Luxe Tailored Co-ord Set 🖤",
    price:2500,
    category:"suites",
    image:"images/black-oversized-blazer-wide-leg-trousers-outfit-hq.png",
},
{
    id:50,
    name:"Ivory Luxe Tailored Co-ord Set 🤍",
    price:3000,
    category:"suites",
    image:"images/mavella-white-luxe-tailored-coord-set-model-hq.png"
},
{
    id:51,
    name:"Noir Muse Tailored Vest Co-ord Set 🖤",
    price:4500,
    category:"suites",
    image:"images/mavella-black-tailored-vest-wide-leg-trouser-set-model-hq.png",
},
{
    id:52,
    name:"Midnight Chain-Detail Tie Co-ord Set 🖤",
    price:3500,
    category:"suites",
    image:"images/mavella-midnight-chain-detail-tie-coord-set-model-hq.png",
},
{
   id:53,
    name:"Noir Tie-Neck Blouse Co-ord Set",
    price:1500,
    category:"suites",
    image:"images/mavella-noir-sculpted-blazer-wide-leg-trouser-set-model-hq.png",
},
{
    id:54,
    name:"Olive Muse Bow-Tie Co-ord Set 💚",
    price:2000,
    category:"suites",
    image:"images/mavella-olive-green-bow-tie-blouse-black-wide-leg-trousers-model-hq.png",
},
{
    id:55,
    name:"Noir Élégance Sculpted Blazer Co-ord Set 🖤",
    price:1500,
    category:"suites",
    image:"images/mavella-noir-sculpted-blazer-wide-leg-trouser-set-model-hq.png",
},
{
    id:56,
    name:"Skyelle Sculpted Wrap Co-ord Set 🩵",
    price:1800,
    category:"suites",
    image:"images/pastel-blue-tailored-suit-full-length-model.png",
},
{
    id:57,
    name:"Mavella Dreamy White Lace Maxi Dress",
    price:2000,
    category:"new arrivals",
    image:"images/mavella-dreamy-white-lace-dress-model-transparent-bg.png"
},
{
    id:58,
    name :"Mavella Noir Pearl Cape Mini Dress",
    price:1500,
    category:"new arrivals",
    image:"images/mavella-noir-pearl-cape-mini-dress-model-transparent.png",
},
{
    id:59,
    name:"Red evening gown",
    price:2000,
    category:"new arrivals",
    image:"images/mavella-burgundy-floral-applique-ball-gown-model-transparent.png"
}
];
// COLLECTIONS (product ids that belong to each collection)
const collectionMap = {
    outerwear: [25,26,27,28,29,30,31,32],
    dresses: [33,34,35,36,37,38,39,40],
    swimwear: [41,42,43,44,45,46,47,48],
    suits: [49,50,51,52,53,54,55,56]
};


// DISPLAY PRODUCTS

const productGrid = document.querySelector("#product-grid");

function displayProducts(productList) {
    productGrid.innerHTML = "";

    productList.forEach(function(product) {
        productGrid.innerHTML += `
            <div class="shop-product-card">
                <div class="shop-product-image" onclick="window.location.href='product.html?id=${product.id}'">
                    <img src="${product.image}" alt="${product.name}">
                    <button class="wishlist-button" aria-label="Add to wishlist">♡</button>
                </div>

                <h3 onclick="window.location.href='product.html?id=${product.id}'" style="cursor: pointer;">
    ${product.name}
</h3>
                <p class="shop-product-price">₹${product.price}</p>

                <button class="shop-add-to-cart" data-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        `;
    });
    
}
// SHOW PRODUCTS (filtered when the URL has ?collection=...)
const urlParams = new URLSearchParams(window.location.search);
const selectedCollection = window.pageCollection || urlParams.get("collection");

if (selectedCollection && collectionMap[selectedCollection]) {
    const filteredProducts = products.filter(function(product) {
        return collectionMap[selectedCollection].includes(product.id);
    });

    if (filteredProducts.length > 0) {
        displayProducts(filteredProducts);
    } else {
        productGrid.innerHTML = `<p class="collection-empty">New ${selectedCollection} pieces are coming soon.</p>`;
    }
} else {
    displayProducts(products);
}