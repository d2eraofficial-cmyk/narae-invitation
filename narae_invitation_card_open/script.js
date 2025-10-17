const book = document.getElementById('book');

const toggle = () => {
  const isOpen = book.classList.toggle('open');
  book.setAttribute('aria-pressed', String(isOpen));
};
book.addEventListener('click', toggle);
book.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    toggle();
  }
});

// If someone shares a link with ?open=true, open the card on load
const params = new URLSearchParams(location.search);
if(params.get('open') === 'true'){
  book.classList.add('open');
  book.setAttribute('aria-pressed','true');
}
