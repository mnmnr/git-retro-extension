const button = document.getElementById('count-btn');
let count = 0;

button.addEventListener('click', () => {
  count += 1;
  button.textContent = `Clicked ${count} ${count === 1 ? 'time' : 'times'}`;
});
