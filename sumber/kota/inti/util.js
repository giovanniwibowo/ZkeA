export const PI = Math.PI, TAU = PI * 2;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export const ease = (k, dt) => 1 - Math.exp(-k * dt);
export const smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
export const WORDS = ['Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh'];
export function softTexture(Tekstur, soft = .55) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 32 * soft, 32, 32, 32);
  gr.addColorStop(0, 'rgba(10,30,50,1)'); gr.addColorStop(1, 'rgba(10,30,50,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new Tekstur(c);
}
