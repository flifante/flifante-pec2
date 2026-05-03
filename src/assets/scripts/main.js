// Bootstrap JS — necesario para accordion, toast, collapse, etc.
import * as bootstrap from 'bootstrap';

// Marcar enlace activo en la navbar según la página actual
(function markActiveNav() {
  const currentFile = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-site__link').forEach(link => {
    const href = link.getAttribute('href').replace('./', '');
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      link.classList.add('navbar-site__link--active');
    }
  });
})();

// Inicializar todos los toasts de la página
const toastElList = document.querySelectorAll('.toast');
toastElList.forEach(toastEl => {
  const toast = new bootstrap.Toast(toastEl, { delay: 4000 });
  // Mostrar el toast al hacer clic en cualquier botón "Reservar"
  document.querySelectorAll('a[href="#inscripcion"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      toast.show();
    });
  });
});
