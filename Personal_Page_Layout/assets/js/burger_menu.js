let burger = document.querySelector('.burger_menu');
let menuOpen = document.querySelector('.header_nav');
let phoneOpen = document.querySelector('.phone');

let burgerLines = document.querySelectorAll(
    '.burger_1, .burger_2, .burger_3'
);

// Перевіряємо наявність необхідних елементів
if (burger && menuOpen && phoneOpen && burgerLines.length === 3) {

    burger.addEventListener('click', function() {

        // Змінюємо стан меню
        const isOpen = menuOpen.classList.toggle('active');

        // Відкриваємо або закриваємо телефон
        phoneOpen.classList.toggle('active', isOpen);

        // Анімуємо лінії бургера
        burgerLines.forEach(line => {
            line.classList.toggle('active', isOpen);
        });

        // Оновлюємо доступність кнопки
        burger.setAttribute('aria-expanded', isOpen);

        // Блокуємо прокручування сторінки
        document.body.style.overflow = isOpen ? 'hidden' : '';

    });

}