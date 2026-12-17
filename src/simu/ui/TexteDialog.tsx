// Dans le jeu, pas de téléchargement possible : le projet s'échange en texte.
import React, { useState } from 'react';
import { Modal } from './Dialogs';

export function TexteDialog({ texte, onClose, onOuvre, dit }: { texte: string; onClose: () => void; onOuvre: (t: string) => void; dit: (t: string, k?: 'ok' | 'err') => void }) {
  const [v, setV] = useState(texte);
  const copie = async () => {
    try { await navigator.clipboard.writeText(v); dit('Projet copié.', 'ok'); }
    catch { const z = document.getElementById('texte-projet') as HTMLTextAreaElement | null; z?.focus(); z?.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* */ } dit(ok ? 'Projet copié.' : 'Texte sélectionné : copiez-le avec Ctrl+C.', ok ? 'ok' : undefined); }
  };
  return <Modal title="Le projet en texte" onClose={onClose}>
    <p>Copiez ce texte et collez-le dans un fichier ou un message. Pour ouvrir un projet reçu, remplacez-le par le sien.</p>
    <textarea id="texte-projet" aria-label="Texte du projet" spellCheck={false} value={v} onChange={(e) => setV(e.target.value)} style={{ width: '100%', height: 'min(240px,34vh)', boxSizing: 'border-box', font: '12px/1.4 ui-monospace,Consolas,monospace', resize: 'vertical' }} />
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
      <button className="btn primary" onClick={copie}>Copier</button>
      <button className="btn" disabled={v === texte || !v.trim()} onClick={() => onOuvre(v)}>Ouvrir ce texte</button>
    </div>
  </Modal>;
}
