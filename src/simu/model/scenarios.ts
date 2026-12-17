// Grands réseaux pédagogiques. Ils utilisent uniquement les fonctions du moteur existant.
import {createProject, addDevice, connect, getPort} from './project';
import type {Device, Project} from './types';

const mask = '255.255.255.0';
function wire(p:Project,a:Device,ap:string,b:Device,bp:string) { connect(p,{device:a.id,port:ap},{device:b.id,port:bp}); }
function ip(d:Device,addr:string,vlan:number) { Object.assign(d.config.host!, {mode:'static',ip:addr,mask,gateway:`10.20.${vlan}.1`}); }
const vlanIds=[10,20,30,40,50,20];
const vlanNames=['ADMIN','USAGERS','SERVEURS','TELEPHONIE','INVITES'];

type Scenario={name:string; groups:string[]; stations:number; allied:boolean};
function buildCampus(spec:Scenario):Project {
 const p=createProject(spec.name); const core=addDevice(p,'cisco-3560',900,100,'Coeur-L3');
 core.config.ipRouting=true;
 for(const [i,v] of [10,20,30,40,50].entries()) {core.config.vlans!.push({id:v,name:vlanNames[i]});core.config.svis!.push({vlan:v,ip:`10.20.${v}.1`,mask,adminUp:true});}
 const counter:Record<number,number>={10:50,20:50,30:50,40:50,50:50};
 const switches:Device[]=[];
 spec.groups.forEach((label,g)=>{
  const v=vlanIds[g],col=g%3,row=Math.floor(g/3), x=col*730,y=300+row*750;
  const isAt=spec.allied && g===0; const sw=addDevice(p,isAt?'at-x230':'cisco-2960',x+300,y,`Acces-${g+1}`);switches.push(sw);
  for(const [i,id] of [10,20,30,40,50].entries())sw.config.vlans!.push({id,name:vlanNames[i]});
  const uplink=isAt?'port1.0.10':'GigabitEthernet0/1'; const trunk=getPort(sw,uplink)!;trunk.mode='trunk';trunk.trunkAllowed=[10,20,30,40,50];
  const cp=getPort(core,`FastEthernet0/${g+1}`)!;cp.mode='trunk';cp.trunkAllowed=[10,20,30,40,50];wire(p,core,cp.name,sw,uplink);
  const port=(n:number)=>isAt?`port1.0.${n}`:`FastEthernet0/${n}`;
  const attach=(d:Device,n:number)=>{getPort(sw,port(n))!.accessVlan=v;wire(p,d,'FastEthernet0',sw,port(n));};
  for(let i=0;i<spec.stations;i++) { const d=addDevice(p,'pc',x+35+(i%5)*135,y+160+Math.floor(i/5)*130,`Poste-${g+1}-${i+1}`);ip(d,`10.20.${v}.${counter[v]++}`,v);attach(d,i+1); }
  p.notes.push({id:`zone-${g+1}`,x:x+20,y:y-100,text:`ZONE ${g+1} · ${label}\nVLAN ${v} · 10.20.${v}.0/24\nPasserelle 10.20.${v}.1`});
 });
 // Le serveur et le client DHCP restent dans le même VLAN : pas de relais simulé.
 const sw0=switches[0],at0=sw0.modelId==='at-x230';const access0=(i:number)=>at0?`port1.0.${i}`:`FastEthernet0/${i}`;
 const srv=addDevice(p,'server',50,225,'Serveur-DHCP');ip(srv,'10.20.10.2',10);Object.assign(srv.config.dhcpService!,{enabled:true,poolStart:'10.20.10.200',mask,maxUsers:20,gateway:'10.20.10.1',dns:''});getPort(sw0,access0(spec.stations+1))!.accessVlan=10;wire(p,srv,'FastEthernet0',sw0,access0(spec.stations+1));
 const client=addDevice(p,'pc',200,225,'Client-DHCP');client.config.host!.mode='dhcp';getPort(sw0,access0(spec.stations+2))!.accessVlan=10;wire(p,client,'FastEthernet0',sw0,access0(spec.stations+2));
 const pr=addDevice(p,'printer',1000,225,'Imprimante-1');ip(pr,'10.20.20.30',20);const sw1=switches[1];getPort(sw1,`FastEthernet0/${spec.stations+1}`)!.accessVlan=20;wire(p,pr,'FastEthernet0',sw1,`FastEthernet0/${spec.stations+1}`);
 const ap=addDevice(p,'ap',1550,225,'Borne-1'),laptop=addDevice(p,'laptop',1650,225,'Portable-1');ip(laptop,'10.20.30.20',30);getPort(switches[2],`FastEthernet0/${spec.stations+1}`)!.accessVlan=30;wire(p,ap,'Ethernet0',switches[2],`FastEthernet0/${spec.stations+1}`);wire(p,laptop,'WiFi0',ap,'Radio1');
 const base=addDevice(p,'dect-base',400,990,'Base-DECT'),t1=addDevice(p,'dect-phone',200,990,'Combine-1'),t2=addDevice(p,'dect-phone',300,990,'Combine-2');ip(t1,'10.20.40.20',40);ip(t2,'10.20.40.21',40);getPort(switches[3],`FastEthernet0/${spec.stations+1}`)!.accessVlan=40;wire(p,base,'Ethernet0',switches[3],`FastEthernet0/${spec.stations+1}`);wire(p,base,'DECT1',t1,'DECT0');wire(p,base,'DECT2',t2,'DECT0');
 p.notes.push({id:'legende',x:1800,y:20,text:'LÉGENDE\n10 Admin · 20 Usagers · 30 Services · 40 Téléphonie · 50 Invités\nRoutage entre tous les VLAN : aucune isolation de sécurité.\nWi-Fi / DECT et impression simplifiés ; pas de DNS, SIP, voix ou Internet simulé.'});
 return p;
}
export const SCENARIOS=[
 {id:'centre-sante',level:'4 · Intermédiaire',title:'Centre de santé pédagogique',description:'Zones administration, personnel, services et téléphonie ; postes génériques, sans simulation médicale.',test:'Poste-1-1 → ping 10.20.20.50 ; Client-DHCP : renouveler ; Combine-1 → Combine-2.',build:()=>buildCampus({name:'Centre de santé — réseau pédagogique',groups:['Administration','Personnel','Services','Téléphonie'],stations:4,allied:true})},
 {id:'campus-ecole',level:'5 · Avancé',title:'Campus scolaire : quatre zones',description:'Administration, salles, services et téléphonie, avec quatre switches d’accès et routage inter-VLAN.',test:'Poste-2-1 → ping 10.20.30.50 ; Portable-1 → ping 10.20.10.2.',build:()=>buildCampus({name:'Campus scolaire — réseau pédagogique',groups:['Administration','Salles de cours','Services et Wi-Fi','Téléphonie'],stations:8,allied:false})},
 {id:'entreprise-zones',level:'6 · Avancé',title:'Grande entreprise : six zones',description:'Plus de 100 appareils répartis en zones, VLAN, imprimante, Wi-Fi et téléphonie DECT simplifiée. Pas de liaisons WAN simulées.',test:'Poste-1-1 → ping 10.20.50.50 ; Poste-2-1 → ping 10.20.20.30 ; DHCP local.',build:()=>buildCampus({name:'Entreprise — six zones pédagogiques',groups:['Administration','Collaborateurs','Services et Wi-Fi','Téléphonie','Invités','Bureaux'],stations:16,allied:false})},
].map(s => ({ ...s, details: [
 'VLAN : 10 administration, 20 usagers, 30 services, 40 téléphonie, 50 invités (zones selon le scénario).',
 'Plan : 10.20.<VLAN>.0/24 ; passerelle .1 ; serveur DHCP 10.20.10.2 ; imprimante 10.20.20.30.',
 'Tous les VLAN sont routés entre eux : aucune isolation de sécurité, y compris pour les invités.',
 'DHCP uniquement dans le VLAN 10 ; Wi-Fi, DECT et impression simplifiés. Pas de DNS, SIP, WAN ou Internet simulé.'
] }));
