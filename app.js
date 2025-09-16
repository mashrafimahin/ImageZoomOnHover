const content = document.querySelectorAll('.faq-item');
const btns = document.querySelectorAll('.arrow');

btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        let targetItem = e.target;

        content.forEach(item => item.classList.remove('active'));

        let container = targetItem.parentElement.parentElement;

        container.classList.add('active');
    })
})