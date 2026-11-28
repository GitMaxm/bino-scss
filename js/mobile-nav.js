
// Mobile nav button
const navBtn = document.querySelector('.mobile-nav-btn');
const nav = document.querySelector('.mobile-nav');
const menuIcon = document.querySelector('.nav-icon');

// Функция для закрытия меню
function closeNav() {
	nav.classList.remove('mobile-nav--open');
	menuIcon.classList.remove('nav-icon--active');
	document.body.classList.remove('no-scroll');
}

navBtn.onclick = function () {
	const isOpen = nav.classList.toggle('mobile-nav--open');
	menuIcon.classList.toggle('nav-icon--active', isOpen);
	document.body.classList.toggle('no-scroll', isOpen);
	navBtn.setAttribute('aria-expanded', String(isOpen));
};

// Получаем все ссылки внутри меню
const navLinks = document.querySelectorAll('.mobile-nav a');

// Добавляем обработчик события для каждой ссылки
navLinks.forEach(function (link) {
	link.addEventListener('click', function () {
		closeNav(); // Закрываем меню при клике на ссылку
		navBtn.setAttribute('aria-expanded', 'false');
	});
});

