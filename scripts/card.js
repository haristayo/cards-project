const cards = [
  {
    id: 1,
    image: 'cards/birthday.jpg',
    name: 'Birthday Card',
    description: 'Celebrate a loved one with a colorful and personalized birthday card.',
    buttonText: 'View Design'
  },
  {
    id: 2,
    image: 'cards/wedding.jpg',
    name: 'Wedding Card',
    description: 'Elegant wedding cards crafted to make special moments unforgettable.',
    buttonText: 'View Design'
  },
  {
    id: 3,
    image: 'cards/playing.jpg',
    name: 'Playing Cards',
    description: 'Premium custom playing cards for collectors, gamers, and magic enthusiasts.',
    buttonText: 'View Design'
  }
];

let cardSummaryHTML = "";

cards.forEach((card) => {
  cardSummaryHTML += `
    <div class="card">
      <img src="${card.image}" alt="${card.name}">
      <div class="card-content">
        <h3 class="card-title">${card.name}</h3>
        <p class="card-text">${card.description}</p>
        <button class="card-button">
          ${card.buttonText}
        </button>
      </div>
    </div>
  `;
});
document.querySelector('.js-card-container')
  .innerHTML = cardSummaryHTML;

document.querySelectorAll('.js-card-button').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.innerText === 'Click') {
      button.innerHTML = 'Clicked';
      button.classList.add('is-clicked')
    } else {
      button.innerHTML = 'Click';
      button.classList.remove('is-clicked')
    }
  })
})
