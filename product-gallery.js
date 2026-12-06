const galleryProductId = new URLSearchParams(window.location.search).get("id") || "1";
const productGalleries = {
    "1": {
        cream: [
            "images/love-note-crop-tee-model-hq.png",
            "images/love-note-crop-tee-back-hq.png",
            "images/love-note-crop-tee-flatlay-hq.png",
            "images/love-note-crop-tee-flatlay-back-hq.png",
            "images/love-note-heart-detail.png",
            "images/love-note-mavella-neck-tag.png",
            "images/love-note-fabric-texture.png",
            "images/love-note-hem-detail.png",
        ],

        maroon: [
            "images/love-note-maroon-front-model-hq.png",
            "images/love-note-maroon-back-model-hq.png",
            "images/love-note-maroon-flatlay-hq.png",
            "images/love-note-maroon-flatlay-back-hq.png",
            "images/love-note-maroon-heart-detail.png",
            "images/love-note-maroon-neck-tag.png",
            "images/love-note-maroon-fabric-texture.png",
            "images/love-note-maroon-hem-detail.png",
        ]
    },

    "2": {
    default: 
         ["images/classic-t-shirt-model-hq.png",
          "images/classic-t-shirt-back-model-hq.png",
          "images/classic-t-shirt-front-flatlay-hq.png",
          "images/classic-t-shirt-back-flatlay-hq.png",
          "images/classic-t-shirt-neck-label-hq.png",
          "images/classic-t-shirt-fabric-texture-hq.png",
          "images/classic-t-shirt-sleeve-hem-hq.png",
         ] 
},
    "3": {
        default: [
            "images/stylish-top-model-hq.png",
            "images/stylish-top-back-model-hq.png",
            "images/stylish-top-front-flatlay-hq.png",
            "images/stylish-top-neckline-detail-hq.png",
            "images/stylish-top-fabric-texture-hq.png",
        ]
    },

    "4": {
        default: [
            "images/mavella-hoodie-model-hq.png",
            "images/mavella-hoodie-back-model-hq.png",
            "images/mavella-hoodie-neckline-detail-hq.png",
            "images/mavella-hoodie-fabric-texture-hq.png",
            "images/mavella-hoodie-cuff-detail-hq.png",
            "images/mavella-hoodie-pocket-detail-hq.png",
        ]
    },

    "5": {
        default: [
            "images/mavella-sweatshirt-model-hq.png",
            "images/mavella-sweatshirt-back-model-hq.png",
            "images/mavella-sweatshirt-neckline-detail-hq.png",
            "images/mavella-sweatshirt-cuff-detail-hq.png",
            "images/mavella-sweatshirt-fabric-texture-hq.png",
            "images/mavella-sweatshirt-front-flatlay-hq.png",
            "images/mavella-sweatshirt-back-flatlay-hq.png",
        ]
    },
    
    "6": {
        default: [
            "images/mavella-st-moritz-polo-tee.png",
            "images/mavella-st-moritz-polo-tee-back.png",
            "images/mavella-st-moritz-polo-tee-neckline-detail.png",
            "images/mavella-st-moritz-polo-tee-sleeve-detail.png",
            "images/mavella-st-moritz-polo-tee-fabric-texture.png",
            "images/mavella-st-moritz-polo-tee-model-hq.png",
        ]
    },
    "7" : {
        default: [
            "images/mavella-poppy-bloom-polo-tee-model-hq.png",
            "images/mavella-poppy-bloom-polo-tee-back-model-hq.png",
            "images/mavella-poppy-bloom-polo-tee-floral-detail.png",
            "images/mavella-poppy-bloom-polo-tee-front-flatlay.png",
            "images/mavella-poppy-bloom-polo-tee-back-flatlay.png",
            "images/mavella-poppy-bloom-polo-tee-neckline-detail.png",
            "images/mavella-poppy-bloom-polo-tee-sleeve-detail.png",
            "images/mavella-poppy-bloom-polo-tee-fabric-texture.png"
        ]
    },
    "8": {
    default: [
        "images/mavella-heartbeat-crop-tee-model-hq.png",
        "images/mavella-heartbeat-crop-tee-back-model-hq.png",
        "images/mavella-heartbeat-crop-tee-front-flatlay.png",
        "images/mavella-heartbeat-crop-tee-back-flatlay.png",
        "images/mavella-heartbeat-crop-tee-heart-detail.png",
        "images/mavella-heartbeat-crop-tee-neckline-tag.png",
        "images/mavella-heartbeat-crop-tee-fabric-texture.png"
    ]
},
"9": {
    default: [
        "images/mavella-what-raglan-tee-model-hq.png",
        "images/mavella-what-raglan-tee-back-model-hq.png",
        "images/mavella-what-raglan-tee-front-flatlay-hq.png",
        "images/mavella-what-raglan-tee-back-flatlay-hq.png",
        "images/mavella-what-raglan-tee-print-detail-hq.png",
        "images/mavella-what-raglan-tee-neckline-detail-hq.png",
        "images/mavella-what-raglan-tee-fabric-texture-hq.png"
    ]
},

"10": {
    default: [
        "images/mavella-cherry-blossom-tee-model-hq.png",
        "images/mavella-cherry-blossom-tee-back-model-hq.png",
        "images/mavella-cherry-blossom-tee-front-flatlay-hq.png",
        "images/mavella-cherry-blossom-tee-back-model-hq.png",
        "images/mavella-cherry-blossom-tee-fabric-texture-hq.png",
        "images/mavella-cherry-blossom-tee-neckline-detail-hq.png",
        "images/mavella-cherry-blossom-tee-hem-detail-hq.png"
    ]
},
"11" :{
    default:[
        "images/mavella-1111-tee-model-hq.png",
        "images/mavella-1111-tee-back-model-hq.png",
        "images/mavella-1111-tee-front-flatlay-hq.png",
        "images/mavella-1111-tee-back-flatlay-hq.png",
        "images/mavella-1111-tee-print-detail-hq.png",
        "images/mavella-1111-tee-neckline-detail-hq.png",
        ]
},
"12" :{
    default:[
        "images/mavella-love-yourself-raglan-tee-model-hq.png",
        "images/mavella-love-yourself-raglan-tee-front-flatlay-hq.png",
        "images/mavella-love-yourself-raglan-tee-back-flatlay-hq.png",
        "images/mavella-love-yourself-raglan-tee-print-detail-hq.png", 
        "images/mavella-love-yourself-raglan-tee-neckline-detail-hq.png"
    ]
},
"13" :  {
    default:[
          "images/mavella-strawberry-tank-top-model-hq.png",
          "images/mavella-strawberry-tank-top-back-model-hq.png",
          "images/mavella-strawberry-tank-top-back-model-hq.png",
          "images/mavella-strawberry-tank-top-front-flatlay-hq.png",
          "images/mavella-strawberry-tank-top-back-flatlay-hq.png",
          "images/mavella-strawberry-tank-top-neckline-detail-hq.png",
          "images/mavella-strawberry-tank-top-fabric-texture-hq.png"
    ]
},
"14": {
    default: [
        "images/mavella-starry-night-tank-top-model-hq.png",
        "images/mavella-starry-night-tank-top-back-model-hq.png",
        "images/mavella-starry-night-tank-top-front-flatlay-hq.png",
        "images/mavella-starry-night-tank-top-back-flatlay-hq.png",
        "images/mavella-starry-night-tank-top-neckline-detail-hq.png",
        "images/mavella-starry-night-tank-top-fabric-texture-hq.png"
    ]
},
"15" : {
    default : [
        "images/mavella-navy-contrast-racer-tank-back-model-hq.png",
        "images/mavella-navy-contrast-racer-tank-model-hq.png",
        "images/mavella-navy-contrast-racer-tank-back-flatlay-hq.png",
        "images/mavella-navy-contrast-racer-tank-back-flatlay-hq.png",
        "images/mavella-navy-contrast-racer-tank-neckline-detail-hq.png",
        "images/mavella-navy-contrast-racer-tank-fabric-texture-hq.png",
    ]
},
"16" :{
    default :  [
        "images/mavella-nautical-stripe-tank-top-model-hq.png",
        "images/mavella-nautical-stripe-tank-top-back-model-hq.png",
        "images/mavella-nautical-stripe-tank-top-front-flatlay-hq.png",
        "images/mavella-nautical-stripe-tank-top-back-flatlay-hq.png",
        "images/mavella-nautical-stripe-tank-top-neckline-detail-hq.png",
        "images/mavella-nautical-stripe-tank-top-hem-detail-hq.png",
        "images/mavella-nautical-stripe-tank-top-fabric-texture-hq.png",
    ]
},
"17":{
    default: [
        "images/mavella-strawberry-print-oversized-tee-model-hq.png",
        "images/mavella-strawberry-print-oversized-tee-back-model-hq.png",
        "images/mavella-strawberry-print-oversized-tee-front-flatlay-hq.png",
        "images/mavella-strawberry-print-oversized-tee-back-flatlay-hq.png",
        "images/mavella-strawberry-print-oversized-tee-neckline-detail-hq.png",
        "images/mavella-strawberry-print-oversized-tee-fabric-texture-hq.png"
    ]
},
"18":{
    default:[
        "images/mavella-orange-swirl-oversized-tee-model-hq.png",
        "images/mavella-tangerine-swirl-oversized-tee-back-flatlay-hq.png",
        "images/mavella-orange-swirl-oversized-tee-model-hq.png.png",
        "images/mavella-tangerine-swirl-oversized-tee-neckline-detail-hq.png",
    ]
},
"19":{
    default:[
        "images/mavella-yellow-bear-tee-model-hq.png",
        "images/mavella-honey-bear-oversized-tee-back-model-hq.png",
        "images/mavella-yellow-bear-tee-model-hq.png",
        "images/mavella-honey-bear-oversized-tee-back-flatlay-hq.png",
        "images/Mavella Label on Yellow T-Shirt-1.png",
    ]
},
"20":{
    default:[
        "images/mavella-new-day-new-chapter-tee-model-hq.png",
        "images/mavella-new-day-new-chapter-tee-back-model-hq.png",
        "images/mavella-new-day-new-chapter-tee-front-flatlay-hq.png",
        "images/mavella-new-day-new-chapter-tee-back-flatlay-hq.png",
        "images/mavella-new-day-new-chapter-tee-print-detail-hq.png",
    ]
},
"21":{
    default:[
        "images/mavella-navy-checkerboard-sweatshirt-model-hq.png",
        "images/mavella-midnight-checkered-sweatshirt-back-model-hq.png",
        "images/mavella-midnight-checkered-sweatshirt-front-flatlay-hq.png",
        "images/mavella-midnight-checkered-sweatshirt-back-flatlay-hq.png",
        "images/mavella-midnight-checkered-sweatshirt-fabric-detail-hq.png",
        "images/mavella-midnight-checkered-sweatshirt-neckline-detail-hq.png",
    ]
},
"22":{
    default :[
        "images/mavella-black-polka-dot-sweatshirt-model-hq.png",
        "images/mavella-midnight-polka-sweatshirt-back-model-hq.png",
        "images/mavella-midnight-polka-sweatshirt-front-flatlay-hq.png",
        "images/mavella-midnight-polka-sweatshirt-back-flatlay-hq.png",
        "images/mavella-midnight-polka-sweatshirt-fabric-detail-hq.png",
        "images/mavella-midnight-polka-sweatshirt-neckline-detail-hq.png",
        "images/mavella-midnight-polka-sweatshirt-cuff-detail-hq.png.png",
    ]
},
"23":{
    default:[
        "images/mavella-monochrome-stripe-knit-sweater-front-flatlay-hq.png",
        "images/mavella-monochrome-stripe-knit-sweater-back-flatlay-hq.png.png",
        "images/mavella-monochrome-stripe-knit-sweater-neckline-detail-hq.png.png",
        "images/mavella-monochrome-stripe-knit-sweater-cuff-detail-hq.png.png",
        "images/mavella-monochrome-stripe-knit-sweater-hem-detail-hq.png.png",
        "images/mavella-monochrome-stripe-knit-sweater-fabric-detail-hq.png.png",
    ]
},
"24":{
    default:[
        "images/mavella-black-white-star-zip-polo-front-flatlay-hq.png.png",
        "images/mavella-allstar-zip-polo-tee-back.png",
        "images/mavella-allstar-zip-polo-tee-neckline.png",
        "images/mavella-allstar-zip-polo-tee-cuff.png",
        "images/mavella-allstar-zip-polo-tee-hem.png",
        "images/mavella-allstar-zip-polo-tee-fabric-detail.png"
    ]
},
"25":  {
    default:[
        "images/mavella-black-plaid-coat-dress-paris.png",
        "images/mavella-black-plaid-coat-dress-back.png",
        "images/mavella-black-plaid-coat-dress-front.png",
        "images/mavella-black-plaid-coat-dress-neckline.png",
        "images/mavella-black-plaid-coat-dress-flat.png",
        "images/mavella-black-plaid-coat-dress-back-flat.png"
    ]
},
"26": {
    default :[
        "images/mavella-black-velvet-high-neck-flared-cuff-dress-model.png",
        "images/mavella-black-velvet-high-neck-flared-cuff-dress-model-back.png",
        "images/mavella-black-velvet-high-neck-flared-cuff-dress-front-flat.png",
        "images/mavella-midnight-velvet-flare-dress-back-flat.png",
        "images/mavella-midnight-velvet-flare-dress-flowing-skirt-detail.png",
    ]
},
"27": {
    default :[
        "images/mavella-burgundy-halter-white-skirt-model.png",
        "images/mavella-burgundy-bow-tie-halter-dress-back.png",
        "images/mavella-burgundy-bow-tie-halter-dress-front-flat.png",
        "images/mavella-burgundy-bow-tie-halter-dress-back-flat.png",
        "images/mavella-burgundy-bow-tie-halter-dress-skirt-detail.png",
    ]
},
"28":{
    default:[
        "images/mavella-navy-starry-tulle-dress-model.png",
        "images/mavella-midnight-star-tulle-dress-model-back.png",
        "images/mavella-midnight-star-tulle-dress-neckline-detail.png",
        "images/mavella-midnight-star-tulle-dress-flowing-skirt-detail.png",
        "images/mavella-midnight-star-tulle-dress-back-bodice-detail.png",
        "images/mavella-midnight-star-tulle-dress-front-flat.png",
    ]
},
"29": {
    default:[
        "images/mavella-black-pearl-starry-wide-leg-jumpsuit-model-hq.png",
        "images/Mavella_Black_Pearl_Jumpsuit_Back_View.png",
        "images/Celestial_Pearl_Noir_Jumpsuit_Product.png",
        "images/Celestial_Pearl_Noir_Jumpsuit_Back_Product.png",
        "images/Celestial_Pearl_Noir_Neckline_Detail.png",
        "images/Celestial_Pearl_Noir_Fabric_Texture.png",
        "images/Celestial_Pearl_Noir_Waist_Detail_HD.png" ,
        
    ]
},
"30":{
    default:[
        "images/Frosted_Snowflake_Fairy_Set_HD.png",
        "images/Frosted_Snowflake_Fairy_Set_Back_View.png",
        "images/Frosted_Snowflake_Fairy_Set_Product_Only.png",
        "images/Frosted_Snowflake_Fairy_Set_Back_Product.png",
        "images/Frosted_Snowflake_Set_Top_Detail_HD.png",
        "images/Frosted_Snowflake_Set_Skirt_Detail_HD.png",
    ]
},
"31":{
    default:[
        "images/Mavella_Starlit_Gown_Front_View_HD.png",
        "images/Mavella_Starlit_Gown_Back_View_HD.png",
        "images/Mavella_Starlit_Gown_Product_Mannequin_Front_View.png",
        "images/Mavella_Starlit_Gown_Product_Mannequin_Back_View.png",
        "images/Mavella_Starlit_Gown_Neckline_Detail.png",
        "images/Mavella_Starlit_Gown_Waist_Detail.png",
        "images/Mavella_Starlit_Gown_Skirt_Layer_Detail.png",
    ]
},
"32":{
    default:[
        "images/Mavella_Burgundy_Bow_Mini_Dress_Front_View_HD.png",
        "images/Mavella_Ruby_Bow_Ruffle_Mini_Dress_Neckline_Detail_HD.png",
        "images/Mavella_Ruby_Bow_Ruffle_Mini_Dress_Waist_Bow_Detail_HD.png",
        "images/Mavella_Ruby_Bow_Ruffle_Mini_Dress_Ruffle_Hem_Detail_HD.png",
        "images/Mavella_Ruby_Bow_Ruffle_Mini_Dress_Bodice_Detail_HD.png",
        "images/Mavella_Ruby_Bow_Ruffle_Mini_Dress_Waist_Drape_Detail_HD.png", 
    ]
},
"33":{
    default:[
        "images/blue-butterfly-maxi-dress.png",
        "images/blue-butterfly-maxi-dress-back.png",
        "images/blue-butterfly-dream-maxi-dress.png",
        "images/blue-butterfly-bodice-detail-hq.png",
        "images/mavella-blue-butterfly-dream-maxi-dress-back-detail.png",
        "images/mavella-blue-butterfly-dress-detail.png",
        "images/mavella-blue-butterfly-dress-tulle-hem.png",
    ]
},
"34" : {
    default:[
        "images/mavella-floral-garden-maxi-dress-front.png",
        "images/mavella-garden-muse-floral-maxi-dress-back.png",
        "images/mavella-garden-muse-floral-maxi-dress-flat.png",
        "images/mavella-garden-muse-floral-maxi-dress-bodice-detail.png",
        "images/mavella-floral-garden-dress-skirt-detail.png",
        "images/mavella-floral-garden-dress-halter-back-detail.png",
    ]
},
"35":{
    default:[
        "images/mavella-sunshine-floral-maxi-dress-model-hq.png",
        "images/mavella-sunshine-meadow-maxi-dress-back-hq.png",
        "images/mavella-sunshine-meadow-maxi-dress-flatlay-hq.png",
        "images/mavella-yellow-dress-smocked-neckline-detail-hq.png",
        "images/mavella-yellow-dress-hem-detail-hq.png",
        "images/mavella-yellow-dress-fabric-swirl-detail-hq.png",
    ]
},
"36":{
    default:[
        "images/mavella-black-halter-tiered-maxi-dress-model-hq.png",
        "images/mavella-midnight-elegance-tiered-maxi-dress-flatlay.png",
        "images/mavella-midnight-elegance-tiered-maxi-dress-back-view.png",
        "images/mavella-midnight-elegance-tiered-hem-detail-hq.png",
        "images/mavella-midnight-elegance-black-fabric-texture-detail-hq.png"
    ]
},
"37":{
    default:[
        "images/mavella-ivory-ruffle-smocked-maxi-dress-model-hq.png",
        "images/mavella-ivory-blossom-ruffle-neckline-detail-hq.png",
        "images/mavella-ivory-blossom-smocked-waist-detail-hq.png",
        "images/mavella-ivory-blossom-tiered-ruffle-hem-detail-hq.png.png",
        "images/mavella-ivory-blossom-fabric-texture-detail-hq.png",
    ]
},
"38":{
    default:[
        "images/mavella-blossom-serenity-maxi-set-main.png",
        "images/mavella-blossom-serenity-floral-maxi-set-flat-lay.png",
        "images/mavella-blossom-serenity-maxi-set-front-back-flat-lay.png",
        "images/mavella-blossom-serenity-maxi-set-detail-collage.png",
        "images/mavella-blossom-serenity-floral-fabric-ruffle-detail.png"
    ]
},
"39":{
    default:[
        "images/mavella-rose-ruffle-mermaid-gown-hero.png",
        "images/mavella-rose-ruffle-mermaid-gown-front-mannequin.png",
        "images/mavella-rose-ruffle-mermaid-gown-back-view.png",
        "images/mavella-rose-ruffle-mermaid-gown-neckline-shoulder-detail.png",
        "images/mavella-rose-ruffle-mermaid-gown-fabric-texture-detail.png",
        "images/mavella-rose-ruffle-mermaid-gown-hem-detail.png",
    ]
},
"40" :{
    default:[
        "images/mavella-sunlit-muse-tulle-gown-front.png",
        "images/mavella-sunlit-muse-tulle-gown-back-view.png",
        "images/mavella-sunlit-muse-tulle-gown-neckline-shoulder-detail.png",
        "images/mavella-sunlit-muse-tulle-gown-back-detail.png",
        "images/mavella-sunlit-muse-tulle-gown-fabric-detail.png",
        "images/mavella-sunlit-muse-tulle-gown-hem-detail.png",
    ]
},
"41":{
    default:[
        "images/mavella-sunset-crochet-beach-set-hero.png",
        "images/mavella-sunset-crochet-beach-set-front.png",
        "images/mavella-sunset-crochet-beach-set-flower-detail.png",
        "images/mavella-sunset-crochet-beach-set-cord-pom-pom-detail.png",
        "images/mavella-sunset-crochet-beach-set-crochet-texture-detail.png",
    ]
},
"42":{
    default:[
        "images/mavella-bow-chic-top-ruffle-skirt-hero.png",
        "images/mavella-bow-chic-coord-set-front-side-back.png",
        "images/mavella-bow-chic-coord-set-flat-lay-detail.png",
    ]
},
"43":{
    default:[
        "images/mavella-black-halter-swim-dress-hero.png",
        "images/mavella-noire-halter-swim-dress-halter-neckline-detail.png",
        "images/mavella-noire-halter-swim-dress-criss-cross-waist-detail.png",
        "images/mavella-midnight-elegance-black-fabric-texture-detail-hq.png",
    ]
},
"44":{
    default:[
        "images/mavella-black-white-trim-beach-romper-hero.png",
        "images/mavella-black-white-trim-beach-romper-flat-lay.png",
        "images/mavella-black-white-trim-beach-romper-back-view.png",
        "images/mavella-coastal-contrast-romper-neckline-waist-hem-details.png",
    ]
},
"45":{
    default:[
        "images/mavella-starfish-halter-swim-dress-model-hq.png",
        "images/mavella-starfish-halter-swim-dress-front-flat-lay.png",
        "images/mavella-noire-halter-swim-dress-swimwear-fabric-detail.png",
        
    ]
},
"46":{
      default:[
        "images/mavella-blush-pink-ruched-halter-swim-dress-model-hq.png",
        "images/mavella-blush-belle-ruched-swim-dress-gallery.png",
        "images/mavella-blush-belle-ruched-swim-dress-flat-lay.png",
      ]
},
"47":{
    default:[
        "images/Navy Sailor Halter Swim Dress 💙.png",
        "images/mavella-navy-sailor-halter-swim-dress-model.png",
        "images/mavella-navy-sailor-halter-swim-dress-gallery.png",
    ]
},
"48":{
    default:[
        "images/mavella-mocha-muse-one-shoulder-swim-dress-model.png",
        "images/mavella-mocha-muse-one-shoulder-swim-dress-gallery.png",
        "images/mavella-mocha-muse-one-shoulder-swim-dress-product-detail.png"
    ]
},
"49":{
    default:[
        "images/black-oversized-blazer-wide-leg-trousers-outfit-hq.png",
        "images/mavella-noir-luxe-tailored-coord-set-side-view.png",
        "images/mavella-noir-luxe-tailored-coord-set-back-view.png",
        "images/mavella-noir-luxe-tailored-coord-set-product-flat-lay.png",
        "images/mavella-noir-luxe-tailored-coord-set-fabric-details.png",
        "images/mavella-noir-luxe-tailored-coord-set-product-flat-lay.png"
    ]
},
"50":{
    default:[
        "images/mavella-white-luxe-tailored-coord-set-model-hq.png",
        "images/mavella-ivory-luxe-tailored-coord-set-back-view-hq.png",
        "images/mavella-ivory-luxe-tailored-coord-set-product-flat-lay-hq.png",
        "images/mavella-ivory-luxe-tailored-coord-set-blazer-details.png",
    ]
},
"51":{
    default:[
        "images/mavella-black-tailored-vest-wide-leg-trouser-set-model-hq.png",
        "images/mavella-noir-muse-tailored-vest-coord-set-back-view-hq.png",
        "images/mavella-noir-muse-tailored-vest-coord-set-product-flat-lay.png",
        "images/mavella-noir-muse-vest-coord-set-white-shirt-styling.png",
        "images/mavella-white-classic-button-down-shirt-product-details.png",
          
    ]
},
"52":{
    default:[
        "images/mavella-midnight-chain-detail-tie-coord-set-full-body-model.png",
        "images/mavella-black-wide-leg-trousers-back-view.png",
        "images/mavella-black-tie-shirt-chain-detail.png",
        "images/mavella-black-tailored-trousers-chain-detail.png",
    ]
},
"53":{
    default:[
         "images/mavella-black-tie-blouse-wide-leg-trouser-coord-set-model-hq.png",
         "images/mavella-black-tie-blouse-wide-leg-trouser-coord-set-model-closeup.png ",
         "images/mavella-black-tie-blouse-wide-leg-trouser-coord-set-back-view.png ",
         "images/mavella-black-tie-blouse-wide-leg-trouser-coord-set-product-flat-lay.png",
        
    ]
},
"54":{
    default:[
          "images/mavella-olive-green-bow-tie-blouse-black-wide-leg-trousers-model-hq.png",
          "images/mavella-olive-green-bow-tie-blouse-black-wide-leg-trousers-flat-lay.png",
          "images/mavella-olive-green-bow-tie-blouse-black-wide-leg-trousers-full-body-hq.png",
          "images/mavella-olive-green-bow-tie-blouse-model-closeup-hq.png",
          "images/mavella-olive-green-bow-tie-blouse-black-wide-leg-trousers-new-pose-hq.png",
    ]
},
"55":{
    default:[
        "images/mavella-noir-sculpted-blazer-wide-leg-trouser-set-model-hq.png",
        "images/mavella-noir-elegance-sculpted-blazer-coord-set-new-pose.png",
        "images/mavella-noir-luxe-tailored-coord-set-back-view.png",
        "images/mavella-noir-elegance-sculpted-blazer-coord-set-model-closeup-hq.png",
        

    ]
},
"56":{
    default:[
         "images/pastel-blue-tailored-suit-full-length-model.png",
         "images/pastel-blue-suit-back-view-model.png",
         "images/pastel-blue-tailored-vest-detail.png",
         "images/pastel-blue-tailored-vest-back-detail.png",
         "images/pastel-blue-tailored-trousers-pocket-detail.png",
    ]
},
"57":{
    default:[
        "images/mavella-dreamy-white-lace-dress-model-transparent-bg.png",
        "images/mavella-dreamy-white-lace-dress-back-view-transparent.png",

    ]
},
"58":{
    default:[
        "images/mavella-noir-pearl-cape-mini-dress-model-transparent.png",
        "images/mavella-noir-pearl-cape-mini-dress-back-view-transparent.png",
        
    ]
},
"59":{
    default:[
        "images/mavella-burgundy-floral-applique-ball-gown-model-transparent.png",
        "images/mavella-burgundy-floral-ball-gown-back-view-hq.png",
        "images/mavella-red-gown-bodice-floral-detail.png"
    ]
},

};

const thumbnailBox = document.getElementById("product-thumbnails");
const mainImage = document.getElementById("product-main-image");
const colourButtons = document.querySelectorAll(".colour-choice");
const colourSection = document.querySelector(".product-colours");

function displayGallery(images) {
    if (!images || !thumbnailBox || !mainImage) return;

    thumbnailBox.innerHTML = `
        <button class="gallery-arrow">⌃</button>
        <button class="gallery-arrow">⌄</button>
    `;

    const bottomArrow = thumbnailBox.lastElementChild;

    images.forEach((image, index) => {
        const img = document.createElement("img");

        img.src = image;
        img.alt = `Product view ${index + 1}`;

        img.addEventListener("click", () => {
            mainImage.src = image;
        });

        thumbnailBox.insertBefore(img, bottomArrow);
    });

    mainImage.src = images[0];
}

// LOVE NOTE CROP TEE
if (galleryProductId === "1") { 
    displayGallery(productGalleries["1"].cream);

    colourButtons.forEach(button => {
        button.addEventListener("click", () => {
            colourButtons.forEach(btn => btn.classList.remove("selected"));
            button.classList.add("selected");

            displayGallery(productGalleries["1"][button.dataset.colour]);
        });
    });

// ALL OTHER PRODUCTS
} else {
    if (colourSection) {
        colourSection.style.display = "none";
    }
    const currentGallery = productGalleries[galleryProductId];
    if (currentGallery) {
        displayGallery(currentGallery.default);
    }
}
