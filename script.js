const texto = document.querySelectorAll('.likes');
const botones = document.querySelectorAll('.like');

botones.forEach((boton, indice) => {
  let count = 0;
  boton.addEventListener('click', () => {
    count++;
    texto[indice].textContent = `${count} like${count > 1 ? '(s)' : ''}`;
  });
});