// Filter buttons
const buttons = document.querySelectorAll('[data-filter]');
buttons.forEach(button => button.addEventListener('click', () => {
  buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.tile').forEach(tile => {
    tile.hidden = button.dataset.filter !== 'all' && tile.dataset.cat !== button.dataset.filter;
  });
}));

// Azure Function visitor counter
const functionApiUrl = 'https://getresumecounterweb.azurewebsites.net/api/GetResumeCounter?code=7gVzmgzs2j85aLXc3erxe9TpsNVXlFqolML1jIxRKBXuAzFuSt58YQ%3D%3D';

fetch(functionApiUrl)
  .then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then(data => {
    document.getElementById('counter').textContent = data.count;
  })
  .catch(error => {
    console.error('Visitor counter error:', error);
    document.getElementById('counter').textContent = 'unavailable';
  });
