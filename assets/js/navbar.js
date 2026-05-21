// =================================
// MOBILE MENU FIX
// =================================

document.addEventListener("click", function(e){

  const mobileBtn =
  document.getElementById("mobile-btn");

  const mobileMenu =
  document.getElementById("mobile-menu");

  // OPEN MENU
  if(e.target.closest("#mobile-btn")){

    mobileMenu.classList.toggle("active");

  }

});

// =================================
// NAVBAR SCROLL
// =================================

window.addEventListener("scroll", () => {

  const navbar =
  document.getElementById("navbar");

  if(!navbar) return;

  if(window.scrollY > 40){

    navbar.classList.add("scrolled");

  }else{

    navbar.classList.remove("scrolled");

  }

});