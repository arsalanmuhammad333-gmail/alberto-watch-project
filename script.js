var swiper = new Swiper('.mySwiper', {
    loop: true,
    speed:800,
    autoplay:{
        delay:3500,
        disableOnInteraction:false,
    },
    pagination:{
        el:'.swiper-pagination',
        clickable:true,
    },
    navigation:{
        nextEl:'.swiper-button-next',
        prevEl:'.swiper-button-prev',
    },

});

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}