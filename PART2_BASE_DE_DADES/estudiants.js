/*
  Treballa amb la variable global obj, que conté un array d'objectes amb els
  accidents carregats. No modifiquis el contingut de js/script.js.

  Després de completar una funció, crea l'esdeveniment corresponent sobre
  l'enllaç del menú. Aquesta connexió també forma part de l'exercici.
*/

// Funció auxiliar per comprovar que el CSV s'ha carregat abans d'executar cap càlcul
function comprovaDadesCarregades() {
  const resultats = document.getElementById("resultats");
  if (!Array.isArray(obj) || obj.length === 0) {
    resultats.replaceChildren();
    const avis = document.createElement("p");
    avis.className = "estat-buit avis-error";
    avis.textContent = "Encara no has carregat cap fitxer CSV. Selecciona primer el CSV de 2025.";
    resultats.appendChild(avis);
    return false;
  }
  return true;
}

function exercici01() {
  if (!comprovaDadesCarregades()) return;

  const resultats = document.getElementById("resultats");
  resultats.replaceChildren();

  const targeta = document.createElement("div");
  targeta.className = "targeta-resultat";

  const titol = document.createElement("h3");
  titol.textContent = "Total d'accidents registrats";

  const dada = document.createElement("p");
  dada.className = "dada-destacada";
  dada.textContent = `${obj.length} accidents`;

  const descripcio = document.createElement("p");
  descripcio.textContent = "Nombre total de registres vàlids carregats des del fitxer CSV de la Guàrdia Urbana de Barcelona.";

  targeta.append(titol, dada, descripcio);
  resultats.appendChild(targeta);
}

function exercici02() {
  if (!comprovaDadesCarregades()) return;

  const resultats = document.getElementById("resultats");
  resultats.replaceChildren();

  const recompteDies = {};
  obj.forEach((accident) => {
    const dia = accident.diaSet || "Desconegut";
    recompteDies[dia] = (recompteDies[dia] || 0) + 1;
  });

  let diaMaxim = "";
  let maxAccidents = 0;

  for (const [dia, total] of Object.entries(recompteDies)) {
    if (total > maxAccidents) {
      maxAccidents = total;
      diaMaxim = dia;
    }
  }

  const targeta = document.createElement("div");
  targeta.className = "targeta-resultat";

  const titol = document.createElement("h3");
  titol.textContent = "Dia de la setmana amb més sinistralitat";

  const dada = document.createElement("p");
  dada.className = "dada-destacada";
  dada.textContent = `${diaMaxim} (${maxAccidents} accidents)`;

  const descripcio = document.createElement("p");
  descripcio.textContent = `El ${diaMaxim.toLowerCase()} concentra el nombre més elevat d'accidents del conjunt de dades analitzat.`;

  targeta.append(titol, dada, descripcio);
  resultats.appendChild(targeta);
}

function exercici03() {
  if (!comprovaDadesCarregades()) return;

  const resultats = document.getElementById("resultats");
  resultats.replaceChildren();

  const mapaDistrictes = new Map();

  obj.forEach((accident) => {
    const codi = accident.nDist;
    const nomEtiqueta = codi === -1
      ? "Districte desconegut o no identificat (-1)"
      : `${codi}. ${accident.districte}`;

    if (!mapaDistrictes.has(codi)) {
      mapaDistrictes.set(codi, { nom: nomEtiqueta, total: 0 });
    }
    mapaDistrictes.get(codi).total += 1;
  });

  const titol = document.createElement("h3");
  titol.textContent = "Distribució d'accidents per districte";

  const llista = document.createElement("ul");
  llista.className = "llista-districtes";

  const districtesOrdenats = [...mapaDistrictes.entries()].sort(([codiA], [codiB]) => {
    if (codiA === -1) return 1;
    if (codiB === -1) return -1;
    return codiA - codiB;
  });

  districtesOrdenats.forEach(([, info]) => {
    const item = document.createElement("li");
    item.innerHTML = `<span class="nom-districte">${info.nom}</span> <strong class="comptador-districte">${info.total} accidents</strong>`;
    llista.appendChild(item);
  });

  resultats.append(titol, llista);
}

function exercici04() {
  creaFormulari();

  const selector = document.getElementById("districtes");
  if (!selector) return;

  const resultats = document.getElementById("resultats");

  const caixaDetall = document.createElement("div");
  caixaDetall.className = "targeta-resultat detall-districte";
  resultats.appendChild(caixaDetall);

  function actualitzaResultatDistricte() {
    const nomSeleccionat = selector.value;
    const total = obj.filter((accident) => accident.districte === nomSeleccionat).length;
    const etiquetaMostra = nomSeleccionat || "Districte desconegut o no identificat";

    caixaDetall.innerHTML = `
      <h3>${etiquetaMostra}</h3>
      <p class="dada-destacada">${total} accidents</p>
      <p>Registres comptabilitzats en aquest districte durant l'any carregat.</p>
    `;
  }

  selector.addEventListener("change", actualitzaResultatDistricte);
  actualitzaResultatDistricte();
}

// Connexió dels enllaços del menú amb cada funció
document.getElementById("exer01").addEventListener("click", function (event) {
  event.preventDefault();
  exercici01();
});

document.getElementById("exer02").addEventListener("click", function (event) {
  event.preventDefault();
  exercici02();
});

document.getElementById("exer03").addEventListener("click", function (event) {
  event.preventDefault();
  exercici03();
});

document.getElementById("exer04").addEventListener("click", function (event) {
  event.preventDefault();
  exercici04();
});