AOS.init();
new Swiper(".reviews_items", {
    slidesPerView: 2.3,
    spaceBetween: 30,
})

const burger_menu = document.querySelector('.burger_menu')
const header_navigate = document.querySelector('.header_navigate')
const header_menu_bg = document.querySelector('.header_menu_bg')

burger_menu.onclick = function() {
    header_navigate.classList.add('active')
    header_menu_bg.classList.add('active')
}
header_menu_bg.onclick = function() {
    header_navigate.classList.remove('active')
    header_menu_bg.classList.remove('active')
}




