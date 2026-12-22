const form = document.querySelector('#checkout');
for (const button of document.querySelectorAll('.dish button')) {
    button.onclick = () => {
        const category = button.closest('.dishes').id;
        form.elements[category].value = button.dataset.value;
        form.onchange();
    };
}
form.onchange = () => {
    form.elements.delivery_time.required = form.elements.delivery_type.value === 'by_time';
    for (const button of document.querySelectorAll('.dish button')) {
        const name = button.closest('.dishes').id;
        button.closest('.dish').classList.toggle('selected', form.elements[name].value === button.dataset.value);
    }
};
form.onreset = () => setTimeout(() => form.onchange(), 0);
