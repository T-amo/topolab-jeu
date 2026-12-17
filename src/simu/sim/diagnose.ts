// Conseils indicatifs fondés sur la raison réellement renvoyée par le moteur.
export function diagnosticAdvice(reason?: string): string[] {
  const r = (reason ?? '').toLowerCase();
  if (r.includes('conflit d’adresse ip')) return ['Attribuez une adresse différente à chaque interface du même réseau.', 'Vérifiez les adresses et masques des équipements mentionnés.'];
  if (r.includes('acl') && r.includes('bloque')) return ['Vérifiez les règles et leur ordre, puis le sens (entrée ou sortie) sur l’interface.', 'Comparez les adresses source et destination à celles des règles.'];
  if (r.includes('passerelle')) return ['Vérifiez l’adresse et le masque du poste, puis sa passerelle par défaut.', 'La passerelle doit être dans le même réseau et son interface doit être active.'];
  if (r.includes('aucune route') || r.includes('pas de route') || r.includes('ne connaît pas de chemin')) return ['Consultez la table de routage avec show ip route.', 'Vérifiez le chemin aller et la route de retour.'];
  if (r.includes('câble') || r.includes('carte réseau') || r.includes('interface') && r.includes('inactive') || r.includes('éteint')) return ['Vérifiez l’alimentation, les câbles et l’état des ports.', 'Sur le switch ou routeur, vérifiez si l’interface est désactivée (shutdown).'];
  if (r.includes('arp') || r.includes('niveau 2')) return ['Vérifiez que la destination ou la passerelle est allumée et câblée.', 'Sur les switches, vérifiez les VLAN des ports et les VLAN autorisés sur les trunks.'];
  if (r.includes('dhcp') || r.includes('pool')) return ['Vérifiez que le serveur DHCP est actif et que sa plage est valide.', 'Le client et le serveur doivent être dans le même VLAN : le relais DHCP n’est pas simulé.'];
  if (r.includes('adresse ip configurée')) return ['Configurez une adresse IPv4 et un masque valides sur la source.'];
  if (r.includes('adresse invalide')) return ['Saisissez une adresse IPv4 complète, par exemple 192.168.1.10.'];
  return ['Vérifiez les adresses IP, les masques, les liens et les équipements allumés.', 'Consultez les étapes du trajet pour repérer le premier échec.'];
}
