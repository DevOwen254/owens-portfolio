document.addEventListener("DOMContentLoaded", function(){

    //select html elements
    const menuToggle=document.getElementById("menu-toggle");
    const navlinks = document.getElementById("nav-links");

    //check elements
    if (!menuToggle || !navlinks){
        console.error("navigation elements were not found");
        return;
    }

    //open and close navigation
    menuToggle.addEventListener("click",function(){
        const isOpen = navlinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute("aria-label", isOpen? "close Navigation menu":"open navigation menu");
    });

    
    //close menu when navigation link is clicked
    const navigationItems = navlinks.querySelectorAll("a");

    navigationItems.forEach(function (link) {
        link.addEventListener("click", function(){
            navlinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label","Open navigation menu");
        });
    });

    //close navigation using Escape
    document.addEventListener("keydown", function(event){
        if (event.key==="Escape"){
            navlinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    });

    console.log("Atomic navigation initialized successfully");

});