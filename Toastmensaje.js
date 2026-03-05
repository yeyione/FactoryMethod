
class ToastMensaje {
  /**
   * Muestra un mensaje Toast de Bootstrap.
   * @param {string} texto - Contenido del mensaje
   * @param {string} titulo - Título del toast (opcional)
   */
  mostrar(texto = '¡Operación exitosa!', titulo = 'Notificación') {

    const anterior = document.getElementById('toast-dinamico');
    if (anterior) anterior.remove();

    const toastEl = document.createElement('div');
    toastEl.id = 'toast-dinamico';
    toastEl.className = 'toast align-items-center border-0 shadow-lg';
    toastEl.setAttribute('role', 'alert');
    toastEl.setAttribute('aria-live', 'assertive');
    toastEl.setAttribute('aria-atomic', 'true');
    toastEl.style.cssText = `
      background: linear-gradient(135deg, #2c1a2e 0%, #3e162c 100%);
      color: #e2e2e2;
      border-left: 4px solid #f700ff !important;
      min-width: 320px;
    `;

    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body d-flex align-items-start gap-3 p-3">
          <span style="font-size:1.4rem;">🔔</span>
          <div>
            <strong style="color:#00d4ff; display:block; margin-bottom:2px;">${titulo}</strong>
            <span style="font-size:0.9rem;">${texto}</span>
          </div>
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto"
                data-bs-dismiss="toast" aria-label="Cerrar"></button>
      </div>
    `;


    let contenedor = document.getElementById('toast-container');
    if (!contenedor) {
      contenedor = document.createElement('div');
      contenedor.id = 'toast-container';
      contenedor.className = 'toast-container position-fixed top-0 end-0 p-3';
      contenedor.style.zIndex = '1100';
      document.body.appendChild(contenedor);
    }

    contenedor.appendChild(toastEl);

    const bsToast = new bootstrap.Toast(toastEl, { delay: 4000 });
    bsToast.show();
  }
}