(() => { const Q = window.LECQ || {}; for (const g of window.GUIDES || []) if (Q[g.id] && Q[g.id].length) g.b.push({ lqs: Q[g.id] }); })();
