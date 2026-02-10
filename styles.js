//Nav Data

const navData = {
    logo: "images/jedi_couture_bag_logo.jpeg",
    links: [
        {name: "Home", link: "#home"},
        {name: "Products", link: "#ourProducts"},
        {name: "About us", link: "#about"},
        {name: "Contact", link: "#footer"}
    ],
    button: "Login"
};


// Nav rendering
document.getElementById("navbar").innerHTML = `
  <div class="">
    <div class="flex justify-between items-center">
      
      <!-- Logo -->
      <img src="${navData.logo}" class="w-12 h-12 rounded-full" alt="Logo">

      <!-- Desktop Nav -->
      <ul class="hidden md:flex gap-10">
        ${navData.links
          .map(
            item => `
            <li>
              <a href="${item.link}"
                 class="text-white text-lg hover:underline">
                ${item.name}
              </a>
            </li>
          `
          )
          .join("")}
      </ul>

      <!-- Desktop Button -->
      <a href="#"
         class="hidden md:block bg-gradient-to-r from-[#8a5a3c] to-[#c9a77d] text-[#f5efe6] px-4 py-2 rounded-md font-semibold hover:from-[#2b1a12] hover:to-[#6f4a34] transition px-4 py-2 rounded-[5px] font-semibold">
        ${navData.button}
      </a>

      <!-- Hamburger -->
      <button id="menuBtn" class="md:hidden text-white text-3xl">
        ☰
      </button>
    </div>

    <!-- Mobile Menu -->
    <div id="mobileMenu"
         class="hidden md:hidden mt-5 flex flex-col items-center gap-6 bg-gradient-to-r from-[#3b2416] via-[#7a4a2e] to-[#d6c1a3] rounded-lg p-6">
      ${navData.links
      .map(
        item => `
        <a href="${item.link}"
          class="text-white text-lg text-center w-full
                  py-2 rounded-md hover:bg-green-700 transition">
          ${item.name}
        </a>
  `
  )
  .join("")}

      <a href="#" class="bg-white text-black w-full text-center py-2 rounded-md font-semibold">
        ${navData.button}
      </a>
    </div>
  </div>
`;

//
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});


mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

//Hero Data

const heroData = {
  title: "Discover and Find Your Own Fashion!",
  description: "Explore our curated collection of stylish clothing tailored to your unique taste. From casual wear to formal attire, we have something for everyone. Start your fashion journey with us today!",
  button: "Explore",
  image: "images/outfit_five.jpg"
}

//Hero Rendering
document.getElementById("hero").innerHTML = `
  <div class="flex flex-col md:flex-row justify-between w-full text-center md:text-left">
    <div class="flex flex-col gap-10 max-w-xl justify-center md:text-left">
      <h1 class="text-3xl md:text-5xl font-bold">
        ${heroData.title}
      </h1>

      <p class="text-base md:text-lg text-gray-700">
        ${heroData.description}
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
        <a href="#ourProducts" class="bg-gradient-to-r from-[#8a5a3c] to-[#c9a77d] text-[#f5efe6] px-4 py-2 rounded-md font-semibold hover:from-[#2b1a12] hover:to-[#6f4a34] transition text-white px-4 py-2 rounded-[5px] hover:bg-green-600 transition text-center">
          ${heroData.button}
        </a>
      </div>
    </div>

    <img src="${heroData.image}" class="h-[450px] w-[400px] object-cover" />
  </div>
`;


//Products Data

const productData = [
  {
    image: "images/outfit_two.jpg",
    content: "Elegant Dress"

  }
  ,
  {
    image: "images/outfit_four.jpg",
    content: "Native Dress"

  }
  ,
  {
    image: "images/outfit_three.jpg",
    content: "Traditional Wear"

  },

];

document.getElementById("productsHeader").innerHTML = `
  <div class="flex flex-col text-center gap-2">
  <h1 class="text-center font-bold text-2xl">Best Selling Products</h1>
  <p class="text-gray-600">Get in on the trend with our curated selection of best selling style.</p>

  </div>

`;
const productInfo = document.getElementById("productContainer");

productData.forEach(product =>{
  productInfo.innerHTML += `
    <div class="bg-white  shadow-[0_0_12px_4px_#f0f0f0] 
      flex flex-col gap-3  ">

      <img src="${product.image}" alt="Sell" class="w-100 h-100  object-cover mx-auto"/>

            <p class="text-sm text-gray-600 text-center">
                  ${product.content}
           </p>

    </div>
  
  
  `;
} );

//Our Products Data

const ourProductData = [
  {
    image: "images/outfit_one.jpg",
    content: "Elegant Dress"

  }
  ,
  {
    image: "images/outfit_six.jpg",
    content: "Elegant Dress"

  }
  ,
  {
    image: "images/outfit_seven.jpg",
    content: "Elegant Dress"

  },
  {
    image: "images/outfit_eight.jpg",
    content: "Elegant Dress"

  },
  {
    image: "images/outfit_nine.jpg",
    content: "Traditional Wear"

  }
  ,
  {
    image: "images/outfit_ten.jpg",
    content: "Traditional Wear"

  }
  ,
  {
    image: "images/outfit_eleven.jpg",
    content: "Traditional Wear"

  },
  {
    image: "images/outfit_twelve.jpg",
    content: "Traditional Wear"

  },
];

document.getElementById("productWriteup").innerHTML = `
  <div class="flex flex-col text-center gap-2">
  <h1 class="text-center font-bold text-2xl">Our Products</h1>
  <p class="text-gray-600">Each piece is thoughtfully designed to balance luxury, comfort, and edge — made for those who refuse to blend in.</p>

  </div>

`;
const ourProductInfo = document.getElementById("ourProductContainer");

ourProductData.forEach(product =>{
  ourProductInfo.innerHTML += `
    <div class="bg-white p-  shadow-[0_0_12px_4px_#f0f0f0] 
      flex flex-col gap-3  ">

      <img src="${product.image}" alt="Sell" class="w-120 h-80  object-cover mx-auto"/>

            <p class="text-sm text-gray-600 text-center">
                  ${product.content}
           </p>

    </div>
  
  
  `;
} );

//About Jedi couture Data

const aboutData = {
  title: "About Jedi Couture!",
  description: "Jedi Couture is where confidence meets craftsmanship. We believe fashion is more than clothing, it’s identity, expression, and power. <br><br> Every Jedi Couture design blends modern elegance with bold detailing, creating timeless pieces that stand out in any room. From carefully selected fabrics to refined tailoring, each collection reflects our commitment to quality, originality, and style that transcends trends. Whether you’re stepping into the spotlight or owning your everyday moments, Jedi Couture equips you to dress with intention.",
  button: "Book now",
  image: "images/dozie_3.jpg"
}

//About Rendering
document.getElementById("ceoInfo").innerHTML = `
  <div class="flex flex-col md:flex-row justify-between w-full text-center md:text-left">
  
  <img src="${aboutData.image}" class="h-[450px] w-[400px] object-cover" />
  
  <div class="flex flex-col gap-6 max-w-xl justify-center md:text-left">
      <h1 class="text-3xl md:text-5xl font-bold">
        ${aboutData.title}
      </h1>

      <p class="text-base md:text-lg text-gray-700">
        ${aboutData.description}
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
        <a href="#footer" class="bg-gradient-to-r from-[#8a5a3c] to-[#c9a77d] text-[#f5efe6] px-4 py-2 rounded-md font-semibold hover:from-[#2b1a12] hover:to-[#6f4a34] transition text-white px-4 py-2 rounded-[5px] text-center">
          ${aboutData.button}
        </a>
      </div>
    </div>

  </div>
`;

//footer
const footerData = {
  logo: "images/jedi_couture_bag2.png",
  description: `Jedi Couture is redefining modern luxury through bold design, quality craftsmanship, and timeless confidence.`,
  navLinks: [
        {name: "Home", link: "#home"},
        {name: "Products", link: "#ourProducts"},
        {name: "About us", link: "#about"},
        {name: "Contact", link: "#footer"}
  ],
  socials: [
        {name: "Instagram", link: "#home"},
        {name: "Facebook", link: "#home"},
        {name: "Tiktok", link: "#home"},
        {name: "WhatsApp", link: "https://wa.me/qr/DFW4GD6HXALLM1"}     
  ],
  creator: {name: "@akeyno_innocent", link: "https://x.com/akeyno_innocent"}
  
};

const footer = document.getElementById("footer");

footer.innerHTML = `

<div class="max-w-7xl mx-auto flex flex-col gap-10">
  <div class="upper_footer flex flex-col md:flex-row md:justify-between md:items-start gap-10">
    
    <div class="flex flex-col gap-3 text-center md:text-left md:max-w-sm">
      <img src="${footerData.logo}" class="w-20 mx-auto md:mx-0 rounded-full" alt="Logo">
      <p class="text-white text-sm leading-relaxed">
        ${footerData.description}
      </p>
    </div>

    <ul class="flex flex-col gap-3 text-center md:text-left">
    <h2 class="text-xl md:text-2xl font-semibold text-white">
    Services
  </h2>
      ${footerData.navLinks
        .map(
          item => `
          <li>
            <a href="${item.link}"
               class="text-white text-base hover:underline transition">
              ${item.name}
            </a>
          </li>
        `
        )
        .join("")}
    </ul>

    <ul class="flex flex-col gap-3 text-center md:text-left">
    <h2 class="text-xl md:text-2xl font-semibold text-white"> Socials </h2>
      ${footerData.socials
        .map(
          item => `
          <li>
            <a href="${item.link}" target="_blank"
               class="text-white text-base hover:underline transition ">
              ${item.name}
            </a>
          </li>
        `
        )
        .join("")}
    </ul>
    
  </div>

  <div class="border-t border-white/20 pt-5 text-center md:text-right">
      <p class="text-sm">
      Created by
      <a href = "${footerData.creator.link}" target = "_blank" 
      class="underline hover:opacity-80 ml-1"> ${footerData.creator.name}
      </a>
      </p>
  </div>


</div>

  
`;
