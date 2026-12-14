// Route de remboursement appelée par la messagerie : montant lu et note soldée.
import assert from 'assert';
import savActions from '../retours/lib/sav-actions.cjs';
import handler from '../api/sav/refund.js';
const { montantDuDansLaNote, decisionMarquage } = savActions;
const note = '[#1090-R1] Colis reçu et conforme. À REMBOURSER À LA MAIN : 89.10 € (détail).';
assert.strictEqual(montantDuDansLaNote(note).refund, 89.1);
const s = decisionMarquage(note, 74.85, '14/12/2026', { solde: true });
assert.ok(s.soldeTotal && s.note.includes('Remboursement FAIT le 14/12/2026 : 89.10 €'));
assert.strictEqual(decisionMarquage(note, 50, '14/12/2026').reste, 39.1);
const res = { setHeader() {}, status(c) { this.code = c; return this; }, json(b) { this.body = b; } };
delete process.env.SAV_ACTIONS_SECRET;
await handler({ method: 'POST', headers: {}, query: {} }, res);
assert.strictEqual(res.code, 503);
process.env.SAV_ACTIONS_SECRET = 'x';
await handler({ method: 'POST', headers: { authorization: 'Bearer y' }, query: {} }, res);
assert.strictEqual(res.code, 403);
console.log('test-sav-refund : OK');
