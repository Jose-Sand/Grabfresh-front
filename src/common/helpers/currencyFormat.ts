
const Usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const Cop = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
});

export {
  Usd,
  Cop,
}
