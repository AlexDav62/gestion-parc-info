// Charger les équipements au démarrage
document.addEventListener('DOMContentLoaded', chargerEquipements);

async function chargerEquipements() {
  try {
    const reponse = await fetch('/api/equipements');
    const equipements = await reponse.json();

    const tbody = document.getElementById('tableau-equipements');
    tbody.innerHTML = '';

    equipements.forEach(eq => {
      const ligne = document.createElement('tr');
      ligne.innerHTML = `
        <td>${eq.id}</td>
        <td>${eq.nom_materiel}</td>
        <td>${eq.type_materiel}</td>
        <td>${eq.adresse_ip || '-'}</td>
        <td>${eq.en_service ? '✅ Oui' : '❌ Non'}</td>
      `;
      tbody.appendChild(ligne);
    });
  } catch (err) {
    document.getElementById('tableau-equipements').innerHTML =
      '<tr><td colspan="5">❌ Erreur de chargement</td></tr>';
  }
}

async function ajouterEquipement() {
  const nom_materiel = document.getElementById('nom_materiel').value.trim();
  const type_materiel = document.getElementById('type_materiel').value.trim();
  const adresse_ip = document.getElementById('adresse_ip').value.trim();
  const messageDiv = document.getElementById('message-retour');

  try {
    const reponse = await fetch('/api/equipements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nom_materiel, type_materiel, adresse_ip })
    });

    const data = await reponse.json();

    if (reponse.ok) {
      messageDiv.className = 'message success';
      messageDiv.textContent = '✅ Équipement ajouté avec succès !';
      // Vider le formulaire
      document.getElementById('nom_materiel').value = '';
      document.getElementById('type_materiel').value = '';
      document.getElementById('adresse_ip').value = '';
      // Recharger le tableau
      chargerEquipements();
    } else {
      messageDiv.className = 'message error';
      messageDiv.textContent = '❌ Erreur : ' + data.erreur;
    }
  } catch (err) {
    messageDiv.className = 'message error';
    messageDiv.textContent = '❌ Erreur de connexion au serveur.';
  }
}