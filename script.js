document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  document.querySelectorAll(".primary-btn, .nav-button, .secondary-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById("products");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});

const cards = document.querySelectorAll(".category-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

card.style.setProperty("--x",(e.clientX-rect.left)+"px");

card.style.setProperty("--y",(e.clientY-rect.top)+"px");

});

});

const searchInput = document.getElementById("searchInput");

const products = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", function(){

const value = this.value.toLowerCase();

products.forEach(product=>{

const text = product.innerText.toLowerCase();

if(text.includes(value)){

product.style.display="block";

}else{

product.style.display="none";

}

});

});