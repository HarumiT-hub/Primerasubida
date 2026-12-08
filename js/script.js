let todoMenu = document.querySelector('#Todo');
let menuBtn = document.querySelector('#menu-btn');
menuBtn.onclick = () => {
    todoMenu.classList.toggle('active');
    menuBtn.classList.toggle('fa-xmark');
};
document.querySelectorAll('#Todo a').forEach(link => {
    link.onclick = () => {
        todoMenu.classList.remove('active');
        menuBtn.classList.remove('fa-xmark');
    };
});