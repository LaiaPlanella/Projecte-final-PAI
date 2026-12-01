const LINIES_NOCTURNES = [
  {
    codi: "N0",
    nom: "Pla de Palau · Circular exterior / Circular interior",
    zona: "centre",
    frequencia: "20 min · 22:20-05:20 / 22:20-06:20",
    nota: "Servei circular nocturn al centre. En festius i vigílies de festiu pot haver-hi ajustos de servei respecte als dies feiners."
  },
  {
    codi: "N1",
    nom: "Zona Franca / Mercabarna · Trinitat Nova",
    zona: "centre",
    frequencia: "15 min · 22:25-04:35 / 22:30-05:30",
    nota: "Connexió nocturna per l'eix central. Primer pas per Gran Via - Balmes, 22:25. Revisa el servei en festius i vigílies."
  },
  {
    codi: "N2",
    nom: "L'Hospitalet de L. (Av. Carrilet) · Badalona (Centre)",
    zona: "metropolita",
    frequencia: "15 min · 23:05-05:20 / 22:45-06:15",
    nota: "Enllaç metropolità entre l'Hospitalet, Barcelona i Badalona. Primer pas Gran Via - Balmes 22:29; 23:31. Pot variar en festius."
  },
  {
    codi: "N3",
    nom: "Barcelona (Collblanc) · Montcada i R. (Can Cuiàs)",
    zona: "metropolita",
    frequencia: "20 min · 22:35-04:55 / 22:40-05:00",
    nota: "Servei urbà i metropolità. En festius i vigílies de festiu les freqüències i sortides poden variar."
  },
  {
    codi: "N4",
    nom: "Estació Marítima (WTC) · El Carmel",
    zona: "centre",
    frequencia: "20 min · 22:30-06:10 / 22:35-04:55",
    nota: "Connexió des del litoral fins al Carmel, amb servei adaptat segons el tipus de dia i festius."
  },
  {
    codi: "N5",
    nom: "Pl. Catalunya · El Carmel",
    zona: "centre",
    frequencia: "20 min · 23:00-05:40 / 22:45-05:25",
    nota: "Servei nocturn entre Plaça Catalunya i el Carmel. Tingues en compte els canvis propis de festius i vigílies."
  },
  {
    codi: "N6",
    nom: "Barcelona (Canyelles) · Sta. Coloma de G. (Les Oliveres)",
    zona: "metropolita",
    frequencia: "20 min · 22:45-05:05 / 22:40-05:20",
    nota: "Enllaç entre Barcelona i Santa Coloma, subjecte a les variacions de servei en dies festius i vigílies."
  },
  {
    codi: "N7",
    nom: "Pedralbes · Diagonal Mar / Fòrum",
    zona: "centre",
    frequencia: "20 min · 23:20-06:00 / 22:40-05:20",
    nota: "Recorregut transversal per Barcelona amb possibles ajustos horaris en festius i vigílies de festiu."
  },
  {
    codi: "N8",
    nom: "Barcelona (Can Caralleu) · Sta. Coloma de G. (Can Franquesa)",
    zona: "metropolita",
    frequencia: "20 min · 22:10-05:10 / 22:30-04:50",
    nota: "Connexió urbana i metropolitana. En dies festius i vigílies poden aplicar-se horaris específics."
  },
  {
    codi: "N9",
    nom: "Barcelona (Pl. Catalunya) · Tiana (Can Gaietà)",
    zona: "metropolita",
    frequencia: "20 min · 22:25-05:05 / 21:40-05:00 ",
    nota: "21:40-22:20, sortides des del Poliesportiu Municipal. Comprova el servei en festius i vigílies."
  },
  {
    codi: "N11",
    nom: "Barcelona (Pl. Catalunya) · Badalona (Hospital Can Ruti)",
    zona: "metropolita",
    frequencia: "20 min · 23:40-06:20 / 22:30-05:10",
    nota: "Enllaç cap a Badalona i Can Ruti. En festius i vigílies de festiu pot variar el ritme de pas."
  },
  {
    codi: "N12",
    nom: "Barcelona (Pg. Marítim) · St. Feliu de L. (La Salut)",
    zona: "metropolita",
    frequencia: "20 min · 22:15-04:35 / 22:45-05:05",
    nota: "Connexió cap al Baix Llobregat amb possibles ajustos en dies festius i vigílies."
  },
  {
    codi: "N13",
    nom: "Barcelona (Rda. Sant Pere) · St. Boi de L. (Hospital / C. Cooperativa)",
    zona: "metropolita",
    frequencia: "20 min · 22:20-04:50 / 22:30-04:50",
    nota: "Servei metropolità cap a Sant Boi, subjecte a les particularitats horàries de festius i vigílies."
  },
  {
    codi: "N14",
    nom: "Barcelona (Pl. Catalunya) · Castelldefels (Centre)",
    zona: "metropolita",
    frequencia: "20 min · 22:50-04:50 / 22:30-04:30",
    nota: "Darrera sortida dissabtes i vigílies de festiu, 05:10."
  },
  {
    codi: "N15",
    nom: "Barcelona (Pg. Marítim) · St. Joan D. (Torreblanca)",
    zona: "metropolita",
    frequencia: "20 min · 22:05-04:25 / 22:45-04:45",
    nota: "Connexió cap a Sant Joan Despí. En festius i vigílies pot haver-hi modificacions de servei."
  },
  {
    codi: "N16",
    nom: "Barcelona (Pl. Catalunya) · Castelldefels (Bellamar)",
    zona: "metropolita",
    frequencia: "20 min · 23:10-05:10 / 23:10-04:50",
    nota: "Servei cap a Castelldefels amb possibles canvis de franges en festius i vigílies de festiu."
  },
  {
    codi: "N17",
    nom: "Barcelona (Pl. Catalunya) · El Prat de L. (Aeroport T1)",
    zona: "metropolita",
    frequencia: "15 min · 22:50-05:00 / 21:55-04:50",
    nota: "Enllaç amb l'Aeroport (T1). En dies festius i vigílies pot presentar variacions d'horari."
  },
  {
    codi: "N18",
    nom: "Barcelona (Pl. Catalunya) · El Prat de L. (Aeroport T1-T2)",
    zona: "metropolita",
    frequencia: "20 min · 22:40-05:20 / 22:40-06:20",
    nota: "Enllaç amb l'Aeroport (T1 i T2), amb possibles adaptacions de servei en festius i vigílies."
  },
  {
    codi: "N19",
    nom: "Barcelona (Pl. Catalunya) · Castelldefels (Pg. Pitort)",
    zona: "metropolita",
    frequencia: "15 min · 00:05-04:50 / 00:18-04:33",
    nota: "Servei cap a la costa de Castelldefels. En festius i vigílies pot variar la freqüència o darrera sortida."
  },
  {
    codi: "N20",
    nom: "Barcelona (Rda. Sant Pere) · St. Boi de L. (Hospital / C. Cooperativa)",
    zona: "metropolita",
    frequencia: "20 min · 22:35-04:55 / 22:20-05:00",
    nota: "Connexió cap a Sant Boi amb possibles canvis de servei en festius i vigílies de festiu."
  },
  {
    codi: "N23",
    nom: "Barcelona (Estació de Sants) · Montcada i R. (Montcada Nova)",
    zona: "metropolita",
    frequencia: "20 min · 22:40-05:20 / 22:40-06:20",
    nota: "Servei des de Sants cap a Montcada. En dies festius i vigílies pot haver-hi ajustos de franja."
  },
  {
    codi: "N24",
    nom: "La Barceloneta · Les Roquetes",
    zona: "centre",
    frequencia: "20 min · 22:35-04:55 / 22:20-05:00",
    nota: "Enllaç entre el litoral i Nou Barris, subjecte a possibles variacions en festius i vigílies."
  },
  {
    codi: "N28",
    nom: "L'Hospitalet de L. (Can Serra) · Barcelona (Diagonal Mar / Fòrum)",
    zona: "metropolita",
    frequencia: "30 min · 22:30-05:15 / 22:45-06:15",
    nota: "Connexió entre l'Hospitalet i el front marítim amb possibles canvis en dies festius i vigílies."
  }
];

function inicialitzarFiltreLinies() {
  const contenidor = document.querySelector("#llista-linies");
  const botons = document.querySelectorAll(".filtre-btn");

  if (!contenidor || botons.length === 0) return;

  function renderitzarLinies(zonaSeleccionada) {
    const filtrades =
      zonaSeleccionada === "totes"
        ? LINIES_NOCTURNES
        : LINIES_NOCTURNES.filter((linia) => linia.zona === zonaSeleccionada);

    contenidor.innerHTML = "";

    filtrades.forEach((linia) => {
      const article = document.createElement("article");
      article.className = "fitxa-linia";

      const cap = document.createElement("div");
      cap.className = "fitxa-linia-cap";

      const codi = document.createElement("span");
      codi.className = "codi-linia";
      codi.textContent = linia.codi;

      const freq = document.createElement("span");
      freq.className = "franja-linia";
      freq.textContent = linia.frequencia;

      const nom = document.createElement("p");
      nom.textContent = linia.nom;

      const nota = document.createElement("p");
      nota.className = "nota-linia";
      nota.textContent = linia.nota;

      cap.appendChild(codi);
      cap.appendChild(freq);
      article.appendChild(cap);
      article.appendChild(nom);
      article.appendChild(nota);
      contenidor.appendChild(article);
    });
  }

  botons.forEach((boto) => {
    boto.addEventListener("click", () => {
      botons.forEach((b) => b.classList.remove("actiu"));
      boto.classList.add("actiu");
      renderitzarLinies(boto.dataset.zona);
    });
  });

  renderitzarLinies("totes");
}

function inicialitzarFaq() {
  const preguntes = document.querySelectorAll(".faq-pregunta");
  if (preguntes.length === 0) return;

  preguntes.forEach((boto) => {
    boto.addEventListener("click", () => {
      const desplegat = boto.getAttribute("aria-expanded") === "true";
      const resposta = boto.nextElementSibling;

      boto.setAttribute("aria-expanded", String(!desplegat));
      if (resposta) {
        resposta.hidden = desplegat;
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  inicialitzarFiltreLinies();
  inicialitzarFaq();
});
