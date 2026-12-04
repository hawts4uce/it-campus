for (const link of document.querySelectorAll('.nav-link')) {
  link.onclick = () => {
    document.querySelector('.nav-link.active').classList.remove('active');
    link.classList.add('active');
  };
}
