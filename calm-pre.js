/* Calm theme: no canvas glow; light/dark preference applied before paint. */
(() => {
 const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'shadowBlur');
 Object.defineProperty(CanvasRenderingContext2D.prototype, 'shadowBlur', {configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, 0); }});
 try { if (localStorage.getItem('moatfolio.theme') === 'light') document.documentElement.classList.add('light'); } catch (e) {}
})();
/* Charts that redraw while their page is hidden (zero size) must not throw. */
(() => { const a = CanvasRenderingContext2D.prototype.arc; CanvasRenderingContext2D.prototype.arc = function (x, y, r, ...rest) { return a.call(this, x, y, Math.max(0, r), ...rest); }; })();
