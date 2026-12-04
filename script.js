for (const link of document.querySelectorAll('.nav-link')) {
  link.onclick = () => {
    document.querySelector('.nav-link.active').classList.remove('active');
    link.classList.add('active');
  };
}

document.getElementById('count').onclick = () => {
  alert('Всего мероприятий: ' + document.querySelectorAll('.event-card').length);
};