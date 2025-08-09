
const slides = document.querySelectorAll('.slide');
const leftBtn = document.querySelector('.nav.left');
const rightBtn = document.querySelector('.nav.right');
const slideContainer = document.querySelector('.slides');

let currentIndex = 1;

function updateSlider() {
  slides.forEach((slide, index) => {
    slide.classList.remove('active');
    if (index === currentIndex) {
      slide.classList.add('active');
    }
  });

  const offset = -currentIndex * 320; // 300px ширина + 2*10px отступ
  slideContainer.style.transform = `translateX(${offset}px)`;
}

leftBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlider();
});

rightBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlider();
});

updateSlider();




const btnMenu = document.querySelector(".menu")
const modalMenu = document.querySelector(".modal__menu")

let menuVisible = false

btnMenu.onclick = () => {
  if(!menuVisible){
    modalMenu.style.right = "50px"
  }else{
    modalMenu.style.right = "-100%"
  }

  menuVisible = !menuVisible
}




const product = [
  {
    img:"public/img/pngwing 5.png",
    title: "Read Headphone",
    price:"$ 256",
    counter: "0"
  },
  {
    img:"public/img/pngwing 5.png",
    title: "Read Headphone",
    price:"$ 256",
    counter: "0"
  }
]


const ourContainer = document.querySelector(".our_latest_prouct")


const createElement = (card) => {

  const productEmplate = `<div class="ilm">
  
  <div class="top-img">
    <img src="${card.img}" alt="" class="pro">
  
    <button class="icon_crt">
      <img src="./public/img/Group 37.png" alt="">
    </button>
  
  </div>
  
  <div class="bottom-txt">
  
    <div class="in">
      
      <div class="star">
        <img src="./public/img/Group 15.png" alt="">
      </div>
  
      <p class="txt11">
        ${card.price}
      </p>
    </div>
  
    <div class="infoo">
        
      <p class="txt12">
        ${card.title}
      </p>
  
      <p class="txt13">
        ${card.price}
      </p>
    </div>
  
   </div>
  </div>`

  return productEmplate
}


product.forEach(productd => {
  ourContainer.insertAdjacentHTML("beforeend", createElement(productd));
});


// ----------------------------------------
const openBtn = document.querySelector('.cart');
const cartModal = document.getElementById('cartModal');

openBtn.addEventListener('click', () => {
  cartModal.classList.toggle('_active');
});



// document.addEventListener("click", (event) => {
//   if(openBtn.event){
//     openBtn.classList.toggle("_active")
//   }else if(cartModal.event){
//     cartModal.classList.remove("_active")
//   }
// })
// ---------------------------------------------

const item = document.querySelectorAll(".ilm")

item.forEach((productCard) => {
  productCard.addEventListener("click", (event) =>{
    if(event.target.tagName = "BUTTON") handleClick(event.target)
   console.log(event.target)
  })
})


function handleClick(btn) {
const prod = btn.closest(".ilm")

const isActive =prod.classList.toggle("_active")

}


// --


document.querySelectorAll(".icon_crt").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".ilm");

    const name = card.querySelector(".txt12").textContent.trim();
    const price = parseFloat(card.querySelector(".txt13").textContent.replace("$", "").trim());
    const imgSrc = card.querySelector(".pro").src;

    // Проверка: есть ли уже такой товар в корзине
    let existingItem = Array.from(cartModal.querySelectorAll(".prod-name"))
      .find(el => el.textContent === name);

    if (existingItem) {
      // Если товар уже есть, просто жмём "+"
      existingItem.closest(".lm_crt").querySelector(".plus").click();
    } else {
      // Создаём HTML нового товара
      const cartItem = document.createElement("div");
      cartItem.classList.add("lm_crt");
      cartItem.innerHTML = `
        <div class="prod">
          <img src="${imgSrc}" alt="" class="siz">
          <div>
            <p class="prod-name">${name}</p>
            <p class="prod-price" data-price="${price}">$ ${price}</p>
          </div>
        </div>
        <div class="g">
          <button class="btn3 plus">+</button>
          <span class="quantity">1</span>
          <button class="btn3 minus">-</button>
        </div>
      `;

      // Логика для + и -
      const plusBtn = cartItem.querySelector(".plus");
      const minusBtn = cartItem.querySelector(".minus");
      const quantityEl = cartItem.querySelector(".quantity");
      const priceEl = cartItem.querySelector(".prod-price");
      const basePrice = price;

      plusBtn.addEventListener("click", () => {
        let qty = parseInt(quantityEl.textContent);
        qty++;
        quantityEl.textContent = qty;
        priceEl.textContent = `$ ${basePrice * qty}`;
      });

      minusBtn.addEventListener("click", () => {
        let qty = parseInt(quantityEl.textContent);
        if (qty > 1) {
          qty--;
          quantityEl.textContent = qty;
          priceEl.textContent = `$ ${basePrice * qty}`;
        }
      });

      cartModal.appendChild(cartItem);
    }
  });
});