const prenom = document.getElementById("prenom");
const nom = document.getElementById("nom");
const tel = document.getElementById("tel");
const btn = document.getElementById("btn-add");
const tbody = document.getElementById("list-contact");
const indice_modifie = document.getElementById("indice");
const recherche = document.getElementById("recherche");
const LIMIT = 5;
let page_actuelle = 0;
let tab_contact = [];

btn.onclick = function () {
  if (
    prenom.value.trim() === "" ||
    nom.value.trim() === "" ||
    tel.value.trim() === ""
  ) {
    alert("Tous les champs sont obligatoires !");
  } else {
    let C = {
      prenom: prenom.value.trim(),
      nom: nom.value.trim(),
      tel: tel.value.trim(),
    };
    if (indice_modifie.value === "") {
      tab_contact.push(C);
      prenom.value = "";
      nom.value = "";
      tel.value = "";
    } else {
      tab_contact[indice_modifie.value] = C;
      indice_modifie.value = "";
      btn.innerText = "Ajouter";
      btn.classList.remove("btn-warning");
    }
    remplir_table();
  }
};
function remplir_table() {
  tbody.innerHTML = "";
  let debut = page_actuelle * LIMIT;
  let fin = debut + LIMIT;
  let mot_cle = recherche.value.trim().toLowerCase();
  let contacts_filtrees = tab_contact.filter(
    (contact) =>
      contact.prenom.toLowerCase().includes(mot_cle) ||
      contact.nom.toLowerCase().includes(mot_cle) ||
      contact.tel.includes(mot_cle),
  );
  contacts_filtrees.slice(debut, fin).forEach((contact, indice) => {
    tbody.innerHTML += `<tr>
                        <td>${indice + 1}</td>
                        <td>${contact.prenom}</td>
                        <td>${contact.nom}</td>
                        <td>${contact.tel}</td>
                        <td>
                            <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact(${indice})">✏️</button>
                            <button class="btn btn-sm btn-outline-danger" onclick="supprimer_contact(${indice})">❌</button>
                        </td>
                    </tr>`;
  }); 
  afficher_pagination();
}
function supprimer_contact(position) {
  if (confirm("Voulez-vous vraiment supprimer ce contact ?")) {
    tab_contact.splice(position, 1);
    let total_pages = Math.ceil(tab_contact.length / LIMIT);
    if (total_pages <= page_actuelle) {
      page_actuelle = total_pages - 1;
    }
    if (tab_contact.length === 0) {
      page_actuelle = 0;
    }
    remplir_table();
  }
}
function modifier_contact(position) {
  indice_modifie.value = position;
  prenom.value = tab_contact[position].prenom;
  nom.value = tab_contact[position].nom;
  tel.value = tab_contact[position].tel;
  btn.innerText = "Mettre à jour";
  btn.classList.remove("btn-success");
  btn.classList.add("btn-warning");
}
recherche.oninput = function () {
  remplir_table();
};
function afficher_pagination() {
  let total_pages = Math.ceil(tab_contact.length / LIMIT);

  pagination.innerHTML = `
    <button onclick="page_actuelle--; remplir_table()" ${page_actuelle === 0 ? "disabled" : ""}>Précédent</button>
    <span>Page ${page_actuelle + 1} / ${total_pages}</span>
    <button onclick="page_actuelle++; remplir_table()" ${page_actuelle === total_pages - 1 ? "disabled" : ""}>Suivant</button>
`;
}
