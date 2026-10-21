// Esperas cancelables para animaciones en bucle. Solo guarda los temporizadores
// pendientes: los cumplidos se descartan, así que no crece aunque corra por horas.
export function createSleeper() {
  const pending = new Set();
  return {
    wait(ms) {
      return new Promise((resolve) => {
        const id = setTimeout(() => {
          pending.delete(id);
          resolve();
        }, ms);
        pending.add(id);
      });
    },
    cancel() {
      pending.forEach(clearTimeout);
      pending.clear();
    },
    get active() {
      return pending.size;
    },
  };
}
