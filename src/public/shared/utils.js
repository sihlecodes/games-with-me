export const createElementNS = document.createElementNS.bind(
  document, 'http://www.w3.org/2000/svg');

export function parsePercentage(percentage) {
  return (percentage.replace('%', '') * 1) / 100;
}
