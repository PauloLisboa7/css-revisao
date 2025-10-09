document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const saibaMaisBtn = document.getElementById('saiba-mais');
  const mainTitle = document.querySelector('#home h1');
  const adicionarProdutoBtn = document.getElementById('adicionar-produto');
  const productsContainer = document.querySelector('.products');
  const themeToggleBtn = document.getElementById('theme-toggle');

  // Task 1: Interact with "Saiba Mais" button
  saibaMaisBtn.addEventListener('click', () => {
    mainTitle.textContent = 'Explore os incríveis personagens das Tartarugas Ninjas!';
    mainTitle.style.color = '#ffa500'; // Change title color to accent color
    saibaMaisBtn.textContent = 'Mensagem Alterada';
  });

  // Task 2: Show alert with product name on "Ver Mais" buttons
  function addVerMaisListeners() {
    const verMaisButtons = document.querySelectorAll('.ver-mais');
    verMaisButtons.forEach(button => {
      button.addEventListener('click', (event) => {
        event.stopPropagation(); // Prevent triggering parent onclick
        alert(`Produto: ${button.dataset.name}`);
      });
    });
  }
  addVerMaisListeners();

  // Task 3: Add new product dynamically
  adicionarProdutoBtn.addEventListener('click', () => {
    const newProduct = document.createElement('div');
    newProduct.classList.add('product', 'new-card');
    newProduct.setAttribute('onclick', "showInfo('Novo Produto')");
    newProduct.innerHTML = `
      <img src="img/Leonardo.png" alt="Novo Produto">
      <p>Novo Produto</p>
      <button class="ver-mais" data-name="Novo Produto">Ver Mais</button>
    `;
    productsContainer.appendChild(newProduct);
    addVerMaisListeners(); // Add listener to new button

    // Remove animation class after animation ends
    newProduct.addEventListener('animationend', () => {
      newProduct.classList.remove('new-card');
    });
  });

  // Task 4: Dark mode toggle with persistence
  function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      themeToggleBtn.textContent = '☀️';
    } else {
      document.body.classList.remove('light-theme');
      themeToggleBtn.textContent = '🌙';
    }
  }

  function toggleTheme() {
    document.body.classList.toggle('light-theme');
    if (document.body.classList.contains('light-theme')) {
      themeToggleBtn.textContent = '☀️';
      localStorage.setItem('theme', 'light');
    } else {
      themeToggleBtn.textContent = '🌙';
      localStorage.setItem('theme', 'dark');
    }
  }

  themeToggleBtn.addEventListener('click', toggleTheme);

  loadTheme();
});
