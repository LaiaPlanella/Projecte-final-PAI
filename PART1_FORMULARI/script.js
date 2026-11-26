// Referencies als elements del DOM
const formulari = document.getElementById("formulariRegistre");
const inputNom = document.getElementById("nom");
const selectEdat = document.getElementById("edat");
const inputCp = document.getElementById("cp");
const inputCorreu = document.getElementById("correu");
const inputPass = document.getElementById("contrasenya");
const inputConf = document.getElementById("confirmacio");
const checkPrivacitat = document.getElementById("privacitat");
const resumDades = document.getElementById("resumDades");

// Funció auxiliar per mostrar o netejar errors visuals
function gestionarEstatCamp(element, idError, missatge) {
    const spanError = document.getElementById(idError);
    if (missatge !== "") {
        element.classList.add("invalid");
        element.classList.remove("valid");
        spanError.textContent = missatge;
        return false;
    } else {
        element.classList.remove("invalid");
        element.classList.add("valid");
        spanError.textContent = "";
        return true;
    }
}

// 1. Capitalitzar la primera lletra de cada paraula i validar el nom
function formatarIValidarNom() {
    let valor = inputNom.value.trim();
    if (valor === "") {
        return gestionarEstatCamp(inputNom, "error-nom", "El nom i cognoms són obligatoris.");
    }

    // Separem per espais i posem la primera lletra en majúscula
    let paraules = valor.split(" ");
    let resultat = [];

    for (let i = 0; i < paraules.length; i++) {
        let paraula = paraules[i];
        if (paraula.length > 0) {
            let capitalitzada = paraula.charAt(0).toUpperCase() + paraula.slice(1).toLowerCase();
            resultat.push(capitalitzada);
        }
    }

    inputNom.value = resultat.join(" ");
    return gestionarEstatCamp(inputNom, "error-nom", "");
}

// 2. Validar rang d'edat seleccionat
function validarEdat() {
    if (selectEdat.value === "") {
        return gestionarEstatCamp(selectEdat, "error-edat", "Has de seleccionar un rang d'edat.");
    }
    return gestionarEstatCamp(selectEdat, "error-edat", "");
}

// 3. Validar codi postal (exactament 5 dígits sense Regex)
function validarCodiPostal() {
    let cp = inputCp.value.trim();
    if (cp.length !== 5) {
        return gestionarEstatCamp(inputCp, "error-cp", "El codi postal ha de tenir exactament 5 dígits.");
    }

    for (let i = 0; i < cp.length; i++) {
        let caracter = cp.charAt(i);
        if (caracter < "0" || caracter > "9") {
            return gestionarEstatCamp(inputCp, "error-cp", "El codi postal només pot contenir números.");
        }
    }
    return gestionarEstatCamp(inputCp, "error-cp", "");
}

// 4. Validar correu electrònic (una sola @ i com a mínim un punt després)
function validarCorreu() {
    let correu = inputCorreu.value.trim();
    let parts = correu.split("@");

    // Si hi ha més o menys d'una @, parts.length no serà 2
    if (parts.length !== 2 || parts[0].length === 0 || parts[1].length === 0) {
        return gestionarEstatCamp(inputCorreu, "error-correu", "El correu ha de tenir una única @ amb text abans i després.");
    }

    let domini = parts[1];
    let indexPunt = domini.indexOf(".");

    // Comprovem que hi hagi un punt després de l'@ i que no estigui ni al principi ni al final
    if (indexPunt <= 0 || indexPunt === domini.length - 1) {
        return gestionarEstatCamp(inputCorreu, "error-correu", "Ha d'haver-hi com a mínim un punt vàlid després de l'@.");
    }

    return gestionarEstatCamp(inputCorreu, "error-correu", "");
}

// 5. Validar contrasenya (mínim 8 caràcters, 1 maj, 1 min, 2 dígits, 1 signe especial)
function validarContrasenya() {
    let pass = inputPass.value;
    if (pass.length < 8) {
        return gestionarEstatCamp(inputPass, "error-contrasenya", "La contrasenya ha de tenir almenys 8 caràcters.");
    }

    let teMajuscula = false;
    let teMinuscula = false;
    let comptadorDigits = 0;
    let teEspecial = false;
    const especials = "!@#$%&?";

    for (let i = 0; i < pass.length; i++) {
        let c = pass.charAt(i);
        if (c >= "A" && c <= "Z") {
            teMajuscula = true;
        } else if (c >= "a" && c <= "z") {
            teMinuscula = true;
        } else if (c >= "0" && c <= "9") {
            comptadorDigits++;
        } else if (especials.includes(c)) {
            teEspecial = true;
        }
    }

    if (!teMajuscula || !teMinuscula || comptadorDigits < 2 || !teEspecial) {
        return gestionarEstatCamp(
            inputPass,
            "error-contrasenya",
            "Falta algun requisit: 1 majúscula, 1 minúscula, 2 dígits o un signe (!@#$%&?)."
        );
    }

    return gestionarEstatCamp(inputPass, "error-contrasenya", "");
}

// 6. Validar coincidència de contrasenya
function validarConfirmacio() {
    if (inputConf.value === "" || inputConf.value !== inputPass.value) {
        return gestionarEstatCamp(inputConf, "error-confirmacio", "Les contrasenyes no coincideixen.");
    }
    return gestionarEstatCamp(inputConf, "error-confirmacio", "");
}

// 7. Validar checkbox de privacitat
function validarPrivacitat() {
    const spanError = document.getElementById("error-privacitat");
    if (!checkPrivacitat.checked) {
        spanError.textContent = "Has d'acceptar la política de privacitat per continuar.";
        return false;
    }
    spanError.textContent = "";
    return true;
}

// Funció per impedir avançar al següent camp si l'actual és invàlid
function assignarValidacioProgressiva(element, funcioValidacio) {
    // Validem en temps real mentre escriu si ja s'havia marcat com a invàlid
    element.addEventListener("input", function () {
        if (element.classList.contains("invalid")) {
            funcioValidacio();
        }
    });

    // Quan intenta sortir del camp (blur), si no és vàlid el retornem al mateix camp
    element.addEventListener("blur", function () {
        let esValid = funcioValidacio();
        if (!esValid) {
            // Petit retard per permetre que el navegador gestioni el focus correctament
            setTimeout(() => element.focus(), 10);
        }
    });
}

// Activem la validació progressiva a cada camp
assignarValidacioProgressiva(inputNom, formatarIValidarNom);
assignarValidacioProgressiva(selectEdat, validarEdat);
assignarValidacioProgressiva(inputCp, validarCodiPostal);
assignarValidacioProgressiva(inputCorreu, validarCorreu);
assignarValidacioProgressiva(inputPass, validarContrasenya);
assignarValidacioProgressiva(inputConf, validarConfirmacio);

// Botons per mostrar / ocultar contrasenya
function configurarBotoUll(idBoto, inputElement) {
    const boto = document.getElementById(idBoto);
    boto.addEventListener("click", function () {
        if (inputElement.type === "password") {
            inputElement.type = "text";
            boto.textContent = "Ocultar";
        } else {
            inputElement.type = "password";
            boto.textContent = "Mostrar";
        }
    });
}

configurarBotoUll("toggle-pass1", inputPass);
configurarBotoUll("toggle-pass2", inputConf);

// Botó Esborrar: neteja estils i missatges
formulari.addEventListener("reset", function () {
    const missatges = document.querySelectorAll(".missatge-error");
    missatges.forEach(m => m.textContent = "");

    const camps = document.querySelectorAll("input, select");
    camps.forEach(c => c.classList.remove("valid", "invalid"));

    resumDades.classList.add("ocult");
    resumDades.innerHTML = "";
});

// Botó Enviar: validació global i resum final sense contrasenyes
formulari.addEventListener("submit", function (event) {
    event.preventDefault();

    let v1 = formatarIValidarNom();
    let v2 = validarEdat();
    let v3 = validarCodiPostal();
    let v4 = validarCorreu();
    let v5 = validarContrasenya();
    let v6 = validarConfirmacio();
    let v7 = validarPrivacitat();

    if (v1 && v2 && v3 && v4 && v5 && v6 && v7) {
        resumDades.classList.remove("ocult");
        resumDades.innerHTML = `
            <h3>Alta confirmada a Nit Segura BCN</h3>
            <p><strong>Nom i cognoms:</strong> ${inputNom.value}</p>
            <p><strong>Rang d'edat:</strong> ${selectEdat.value}</p>
            <p><strong>Codi postal:</strong> ${inputCp.value}</p>
            <p><strong>Correu electrònic:</strong> ${inputCorreu.value}</p>
            <p><em>La teva contrasenya s'ha desat de forma segura i no es mostra per privacitat.</em></p>
        `;
    } else {
        resumDades.classList.add("ocult");
    }
});