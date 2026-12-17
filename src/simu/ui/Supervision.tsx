import React, {useMemo,useState} from 'react';
import type {Project} from '../model/types';
import {l3Interfaces,linkState} from '../sim/topology';
import {getModel} from '../devices/catalog';
import {Modal} from './Dialogs';

export function Supervision({project,onClose,onFocus}:{project:Project;onClose():void;onFocus(id:string):void}) {
 const [query,setQuery]=useState('');
 const rows=useMemo(()=>project.devices.map(d=>({d,interfaces:l3Interfaces(project,d),model:getModel(d.modelId)})),[project]);
 const ips=new Map<string,string[]>();for(const {d,interfaces} of rows)for(const i of interfaces)if(i.ip)ips.set(i.ip,[...(ips.get(i.ip)??[]),`${d.name} (${i.name})`]);
 const duplicate=[...ips.entries()].filter(([,names])=>names.length>1);
 const unavailable=project.links.filter(l=>{const s=linkState(project,l.id);return !s || s.a!=='up' || s.b!=='up';});
 const displayed=rows.filter(({d,interfaces,model})=>`${d.name} ${model.label} ${interfaces.map(i=>i.ip).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
 const vlans=[...new Map(project.devices.flatMap(d=>(d.config.vlans??[]).map(v=>[`${v.id}:${v.name}`,v] as const))).values()].sort((a,b)=>a.id-b.id);
 return <Modal title="Supervision du projet" wide onClose={onClose}><div className="supervision">
  <p className="sub">État de la configuration simulée, pas une supervision du réseau réel.</p>
  <div className="supervision-stats"><span><b>{project.devices.length}</b> équipements</span><span><b>{project.links.length}</b> liens</span><span><b>{unavailable.length}</b> liens inactifs</span><span><b>{rows.filter(r=>r.d.poweredOn===false).length}</b> éteints</span></div>
  <details><summary>Points à vérifier ({unavailable.length+duplicate.length})</summary>
   {unavailable.map(l=><p key={l.id}>Lien inactif : {project.devices.find(d=>d.id===l.a.device)?.name} / {l.a.port} ↔ {project.devices.find(d=>d.id===l.b.device)?.name} / {l.b.port}. Vérifiez les deux extrémités et leur alimentation.</p>)}
   {duplicate.map(([ip,names])=><p key={ip}>Adresse {ip} répétée : {names.join(', ')}. Conflit possible seulement si les interfaces partagent le même domaine réseau ; vérifiez les VLAN.</p>)}
   {!unavailable.length&&!duplicate.length&&<p>Aucun lien inactif ni adresse répétée détectés par ces contrôles limités.</p>}
  </details>
  <details><summary>VLAN configurés ({vlans.length})</summary><p>{vlans.length?vlans.map(v=>`${v.id} · ${v.name}`).join(' ; '):'Aucun VLAN configuré.'}</p><small>La présence d’un VLAN ne garantit pas que les ports ou trunks sont correctement configurés.</small></details>
  <label htmlFor="supervision-search"><b>Rechercher un équipement ou une adresse</b></label><input id="supervision-search" type="search" placeholder="Nom, modèle ou adresse IP" value={query} onChange={e=>setQuery(e.target.value)}/>
  <div className="supervision-list">{displayed.map(({d,interfaces,model})=><div className="supervision-row" key={d.id}><div><b>{d.name}</b><div className="sub">{model.label} · {d.poweredOn===false?'éteint':'allumé'}</div><div className="sub">{interfaces.length?interfaces.map(i=>`${i.name} : ${i.ip || 'non configurée'} (${i.up?'active':'inactive'})`).join(' · '):'Aucune interface IP configurée'}</div></div><button className="btn" onClick={()=>onFocus(d.id)}>Voir sur le plan</button></div>)}{!displayed.length&&<p>Aucun équipement trouvé.</p>}</div>
 </div></Modal>;
}
