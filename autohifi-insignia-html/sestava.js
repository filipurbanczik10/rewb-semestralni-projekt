const formular = document.querySelector('#sestava');
const zprava = document.querySelector('#zprava');
const klic = 'autohifi-v-insignii-sestava';

try {
    const ulozeneUdaje = JSON.parse(localStorage.getItem(klic));

    if (ulozeneUdaje) {
        for (const pole of formular.elements) {
            if (pole.type === 'checkbox' || pole.type === 'radio') {
                pole.checked = ulozeneUdaje[pole.name] === pole.value;
            } else if (pole.name) {
                pole.value = ulozeneUdaje[pole.name] ?? '';
            }
        }
        zprava.textContent = 'Načetla se poslední uložená sestava.';
    }
} catch {
    zprava.textContent = 'Dřívější sestavu se nepodařilo načíst.';
}

formular.addEventListener('submit', function (udalost) {
    udalost.preventDefault();
    const udaje = Object.fromEntries(new FormData(formular));

    try {
        localStorage.setItem(klic, JSON.stringify(udaje));
        zprava.textContent = 'Sestava byla uložena.';
    } catch {
        zprava.textContent = 'Prohlížeč nepovolil uložení sestavy.';
    }
});
