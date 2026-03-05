
class MensajeFactory {
  /**
   * Retorna una instancia del tipo de mensaje solicitado.
   * @param {string} tipo - 'toast' o 'alert'
   * @returns {ToastMensaje|AlertMensaje}
   */
  getObjectInstance(tipo) {
    switch (tipo.toLowerCase()) {
      case 'toast':
        return new ToastMensaje();
      case 'alert':
        return new AlertMensaje();
      default:
        throw new Error(`Tipo de mensaje desconocido: "${tipo}"`);
    }
  }
}