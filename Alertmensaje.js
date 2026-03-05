
class AlertMensaje {
  /**
   * Muestra un mensaje Alert de Bootstrap dentro del contenedor indicado.
   * @param {string} texto - Contenido del mensaje
   * @param {string} tipo  - Variante Bootstrap: 'success','danger','warning','info', etc.
   */
  mostrar(texto = '¡Esto es una alerta!', tipo = 'info') {
    const contenedor = document.getElementById('alert-container');
    if (!contenedor) {
      console.error('No se encontró el contenedor #alert-container en el DOM.');
      return;
    }

    // Limpiar alertas previas
    contenedor.innerHTML = '';

    const iconos = {
      success: '✅',
      danger:  '❌',
      warning: '⚠️',
      info:    'ℹ️',
      primary: '📌',
    };
    const icono = iconos[tipo] || 'ℹ️';

    const alertEl = document.createElement('div');
    alertEl.className = `alert alert-${tipo} alert-dismissible fade show d-flex align-items-center gap-3 shadow`;
    alertEl.setAttribute('role', 'alert');
    alertEl.style.cssText = `
      border-radius: 12px;
      border: none;
      font-size: 0.95rem;
      animation: slideIn 0.35s ease;
    `;

    alertEl.innerHTML = `
      <span style="font-size:1.5rem;">${icono}</span>
      <div>
        <strong>Mensaje Alert</strong><br>
        ${texto}
      </div>
      <button type="button" class="btn-close ms-auto"
              data-bs-dismiss="alert" aria-label="Cerrar"></button>
    `;

    contenedor.appendChild(alertEl);

    // Auto-cerrar a los 5 segundos
    setTimeout(() => {
      const bsAlert = bootstrap.Alert.getOrCreateInstance(alertEl);
      if (bsAlert) bsAlert.close();
    }, 5000);
  }
}