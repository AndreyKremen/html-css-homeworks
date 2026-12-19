let burger = document.querySelector('.burger_menu');
let menuOpen = document.querySelector('.header_nav');
let burgerOne = document.querySelector('.burger_1');
let burgerTwo = document.querySelector('.burger_2');
let burgerThree = document.querySelector('.burger_3');
burger.addEventListener('click', function() {
    menuOpen.classList.toggle('active');
    burgerOne.classList.toggle('active');
    burgerTwo.classList.toggle('active');
    burgerThree.classList.toggle('active');
})