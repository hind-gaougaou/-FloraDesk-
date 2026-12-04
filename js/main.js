 
 import axios from "https://cdn.jsdelivr.net/npm/axios@1/dist/esm/axios.min.js";
 
 let plants = []
const etatListe = document.querySelector("#etat-liste");
const liste = document.querySelector("#plants-list");
function afficherMessage(message) {
  if (!etatListe) return;
  etatListe.textContent = message;
  etatListe.style.display = "block";
}

function masquerMessage() {
  if (!etatListe) return;
  etatListe.textContent = "";
  etatListe.style.display = "none";
}

function viderListe() {
  while (liste.firstChild) {
    liste.removeChild(liste.firstChild);
  }
}


 let modifierajout=null 
async function getdata() {
  const responce = await fetch("../data/plantes.json");
  if (!responce.ok) {
    throw new Error("Erreur de chargement du fichier JSON");
  }
  const plantes = await responce.json();
  return plantes;
}

async function init() {
  viderListe();
  afficherMessage("Chargement...");
  try {
     const reeldata = await getdata();
  console.log(reeldata);
      plants = reeldata.plants
   console.log(plants)
   updateKPIs()
   viderListe();
    masquerMessage();
  plants.forEach((plante) => {
    affichagecarte(plante);
  });
  } catch (error) {
    console.error("Erreur init :", error);
    viderListe();
    afficherMessage("Erreur lors du chargement des plantes.");
    
  }
 

}
init();
// gestion des eroooooooooor

const btn_ajout = document.querySelector(".button-ajoute");

const formule = document.querySelector("#form-dialog");
const btn_enregistre = document.querySelector("#enreg-dialog");
const btn_annuler = document.querySelector("#close-dialog");
const form = document.querySelector("#plant-form");


//   infos
const tri=document.querySelector("#tri-plants")
const filtre =document.querySelector("#category-filter")
const recherch =document.querySelector("#search")
const nom = document.querySelector("#name");
const nom_scientific = document.querySelector("#scientificName");
const categorie = document.querySelector("#category");
const exposition = document.querySelector("#exposition");
const arrosage = document.querySelector("#watering");
const price = document.querySelector("#price");
const picture = document.querySelector("#image");
const quantite = document.querySelector("#quantity");



//  affiche de dialog

btn_ajout.addEventListener("click", () => {
    modifierajout=null;
  form.reset();
  formule.showModal();
});
 
//  close dialog
btn_annuler.addEventListener("click", () => {
   modifierajout=null
  form.reset();
  formule.close();
  document.querySelectorAll(".error").forEach((span) => {
  span.textContent = "";
});
});
  

//   enregistrement de plant

form.addEventListener("submit", (e) => {
  
  e.preventDefault();
  if (!verifierFormulaire()) {
    return;
  }
   const imgFinale = picture.value.trim() || "images/img1.jpg";
  if (modifierajout) {
    modifierajout.name = nom.value.trim();
    modifierajout.exposition = exposition.value.trim();
    modifierajout.image = imgFinale;
    modifierajout.category = categorie.value.trim();
    modifierajout.price = Number(price.value);
    modifierajout.quantity =  Number(quantite.value);
    modifierajout.scientificName = nom_scientific.value.trim();
    modifierajout.watering = arrosage.value.trim();
    modifierajout = null;
     
    viderListe();
    masquerMessage();
    plants.forEach((plt)=>{
       affichagecarte(plt)
       
    })
  } else {
  
    ajouteplante(imgFinale);
  }
updateKPIs()
  form.reset();
  formule.close();
});
  


//   fonction d'ajoute

function ajouteplante(imgFinale = "images/img1.jpg") {
  let nouvelle_plant = {
    id: plants.length + 1,
    category: categorie.value,
    exposition: exposition.value,
    image: picture.value,
    name: nom.value,
    price: Number(price.value),
    quantity: Number(quantite.value),
    scientificName: nom_scientific.value,
    watering: arrosage.value,
  };
       plants.push(nouvelle_plant)
       console.log( plants);
  affichagecarte(nouvelle_plant);
  updateKPIs()
}
  const regexTexte = /^[a-zA-ZÀ-ÿ\s'-]{2,60}$/;
const regexEntier = /^\d+$/;
const regexPrix = /^\d+(\.\d{1,2})?$/;
const regexUrl = /^https?:\/\/.+/i;
function verifierFormulaire() {
  let ok = true;

  const nameErr = document.querySelector("#name-error");
  if (!regexTexte.test(nom.value.trim())) {
    if (nameErr) nameErr.textContent = "Nom commun invalide (2 caractères min).";
    ok = false;
  } else {
    if (nameErr) nameErr.textContent = "";
  }

  const sciErr = document.querySelector("#scientific-error");
  if (!regexTexte.test(nom_scientific.value.trim())) {
    if (sciErr) sciErr.textContent = "Nom scientifique invalide.";
    ok = false;
  } else {
    if (sciErr) sciErr.textContent = "";
  }

  const catErr = document.querySelector("#category-error");
  if (!regexTexte.test(categorie.value.trim())) {
    if (catErr) catErr.textContent = "Catégorie invalide.";
    ok = false;
  } else {
    if (catErr) catErr.textContent = "";
  }

  const expoErr = document.querySelector("#exposition-error");
  if (!regexTexte.test(exposition.value.trim())) {
    if (expoErr) expoErr.textContent = "Exposition invalide.";
    ok = false;
  } else {
    if (expoErr) expoErr.textContent = "";
  }

  const waterErr = document.querySelector("#watering-error");
  if (!regexTexte.test(arrosage.value.trim())) {
    if (waterErr) waterErr.textContent = "Arrosage invalide.";
    ok = false;
  } else {
    if (waterErr) waterErr.textContent = "";
  }

  const qteErr = document.querySelector("#quantity-error");
  if (!regexEntier.test(quantite.value.trim())) {
    if (qteErr) qteErr.textContent = "Quantité entière positive requise.";
    ok = false;
  } else {
    if (qteErr) qteErr.textContent = "";
  }

  const priceErr = document.querySelector("#price-error");
  if (!regexPrix.test(price.value.trim()) || Number(price.value) <= 0) {
    if (priceErr) priceErr.textContent = "Prix positif requis.";
    ok = false;
  } else {
    if (priceErr) priceErr.textContent = "";
  }

  const imgErr = document.querySelector("#image-error");
  const imgVal = picture.value.trim();
  if (imgVal !== "" && !regexUrl.test(imgVal)) {
    if (imgErr) imgErr.textContent = "URL image invalide (http:// ou https://).";
    ok = false;
  } else {
    if (imgErr) imgErr.textContent = "";
  }

  return ok;
}

// Validation en temps réel
const champsFormulaire = [
  nom,
  nom_scientific,
  categorie,
  exposition,
  arrosage,
  quantite,
  price,
  picture,
];

champsFormulaire.forEach((champ) => {
  if (champ) {
    champ.addEventListener("input", verifierFormulaire);
  }
});
   

//  fonction d'affichage des cartes

function affichagecarte(plante) {
  const cart = document.createElement("article");
  cart.className = "plant-card";

  const image = document.createElement("img");
  image.src = plante.image;
  image.alt = plante.name;

  const infos = document.createElement("div");
  infos.className = "plant-info";

  const category = document.createElement("span");
  category.className = "plant-category";
  category.textContent = plante.category;

  const status = document.createElement("span");
  status.className = "stock-status";
  status.textContent = plante.exposition;

  const title = document.createElement("h3");
  title.textContent = plante.name;

  const seinc_title = document.createElement("p");
  seinc_title.className = "scientific-name";
  seinc_title.textContent = plante.scientificName;
  const quantit = document.createElement("p");

  const prix = document.createElement("p");
  quantit.textContent = "Quantité : " + plante.quantity;
  prix.textContent = "Prix unitaire : " + plante.price + " DH";

  const modifier = document.createElement("button");
  modifier.className = "btn-modifier";
  modifier.type = "button";
  modifier.textContent = "Modifier";

  modifier.addEventListener("click",()=>{
      modifierinfosdesplante(plante)

  })

  const supprimer = document.createElement("button");
  supprimer.className = "btn-supprimer";
  supprimer.type = "button";
  supprimer.textContent = "Supprimer";
  supprimer.addEventListener("click", () => {
     supprimerplant(plante,cart)
     console.log(plants)
  });
  if (Number(plante.quantity) <= 5) {
  const badgeCritique = document.createElement("span");
  badgeCritique.className = "badge-critique";
  badgeCritique.textContent = "Stock critique";
  infos.appendChild(badgeCritique);
}

  infos.append(
    category,
    status,
    title,
    seinc_title,
    quantit,
    prix,
    modifier,
    supprimer,
  );
  cart.append(image, infos);

  liste.appendChild(cart);
}
 


    // function de supprimer

function supprimerplant(plante,cart) {
  const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
  if (!confirmation) {
    return;
  } else {
    plants = plants.filter((p) => p !== plante);
    cart.remove();
  }
  updateKPIs()
}


// fonction de modifier 

function modifierinfosdesplante(plante){
     modifierajout=plante
  nom.value = plante.name
 nom_scientific.value = plante.scientificName
 categorie.value = plante. category
 exposition.value = plante. exposition
 arrosage.value = plante.watering
 price.value =plante.price
 picture.value = plante.image
 quantite.value = plante. quantity
 formule.showModal()

}

  function fitrage(){
     recherch.addEventListener("input",recherche)
      filtre.addEventListener("change",filtr)
      tri.addEventListener("change",trier)

  }
 
      // recherche
  function recherche(){
    
    const text=recherch.value.trim().toLowerCase()
      const resultat = plants.filter((plante)=>{

      const nominp = (plante.name || "").toLowerCase().includes(text);
    const sciinp = (plante.scientificName || "").toLowerCase().includes(text);
    return nominp || sciinp;
        
    });
     viderListe();
  if (resultat.length === 0) {
    afficherMessage("Aucune plante trouvée.");
    return;
  }
    masquerMessage();
   resultat.forEach((plante) => {
    affichagecarte(plante);
  });


  
     
  }

  // filtrer 
    
 function filtr() {
  const selectcat = filtre.value.toLowerCase();
  viderListe();

  if (selectcat === "all" || selectcat === "") {
    masquerMessage();
    plants.forEach((plante) => {
      affichagecarte(plante);
    });
  } else {
    const result = plants.filter((plante) => {
      return (plante.category || "").toLowerCase().includes(selectcat);
    });

    if (result.length === 0) {
      afficherMessage("Aucune plante dans cette catégorie.");
    } else {
      masquerMessage();
      result.forEach((plante) => {
        affichagecarte(plante);
      });
    }
  }
}
    
  

  

//  tri 


function trier() {
  const trivalue = tri.value;

  switch (trivalue) {
    case "name-az":
      plants.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
      break;
    case "name-za":
      plants.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
      break;
    case "price-c":
      plants.sort((a, b) => Number(a.price) - Number(b.price));
      break;
    case "price-d":
      plants.sort((a, b) => Number(b.price) - Number(a.price));
      break;
    case "quantity-c":
      plants.sort((a, b) => Number(a.quantity) - Number(b.quantity));
      break;
    case "quantity-d":
      plants.sort((a, b) => Number(b.quantity) - Number(a.quantity));
      break;
    default:
      break;
  }

  viderListe();
  masquerMessage();
  plants.forEach((plante) => {
    affichagecarte(plante);
  });
} 

   fitrage()


  //  kpi
  const kpiReferences = document.querySelector("#number");
const kpiQuantity = document.querySelector("#kpi-quantity");
const kpiValue = document.querySelector("#kpi-value");
const kpiCritical = document.querySelector("#kpi-critical");

function updateKPIs() {

  const nbReferences = plants.length;
const totalQuantity = plants.reduce((acc, plante) => {
    const qte = Number(plante.quantity) || 0;
    return acc + qte;
  }, 0);

  const totalValue = plants.reduce((acc, plante) => {
    const qte = Number(plante.quantity) || 0;
    const prix = Number(plante.price) || 0;
    return acc + qte * prix;
  }, 0);

  const plantesCritiques = plants.filter((plante) => {
    const qte = Number(plante.quantity) || 0;
    return qte <= 5;
  });

  const criticalCount = plantesCritiques.length;

  if (kpiReferences) kpiReferences.textContent = nbReferences;
  if (kpiQuantity) kpiQuantity.textContent = totalQuantity;
  if (kpiValue) kpiValue.textContent = `${totalValue} DH`;
  if (kpiCritical) kpiCritical.textContent = `${criticalCount} Action requise`;
}
  








               //meteo

// const URL = "https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json"
 const villes=document.querySelector("#meteo")
 const meteoville=document.querySelector("#meteo-ville")
  const meteotemper=document.querySelector("#meteo-temp")
  const meteodescrption=document.querySelector("#meteo-desc")
  const meteohumudite=document.querySelector("#meteo-hum")
 const meteopreciption=document.querySelector("#meteo-pluie")
  const meteovent=document.querySelector("#meteo-vent")
const btnChercherMeteo = document.querySelector("#chercher-meteo");
const meteoconseil = document.querySelector("#meteo-conseil");

function genererConseil(temp, pluie, vent) {
  if (pluie > 0) {
    return "Risque de pluie : réduire l'arrosage extérieur.";
  } else if (temp >= 30) {
    return "Forte chaleur : surveiller l'hydratation des plantes.";
  } else if (vent >= 25) {
    return "Vent fort : éviter l'arrosage foliaire.";
  } else {
    return "Conditions favorables pour l'arrosage ciblé.";
  }
}

async function getdonnee(ville) {
       if (!ville || !ville.trim()) return;
  
        meteodescrption.textContent = "Chargement..."
    try {
      
       const reponse = await axios.get( `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=en&format=json`);
      
       if (!reponse.data.results|| reponse.data.results.length === 0) {
         if (meteodescrption) {
        meteodescrption.textContent = "Ville introuvable.";
      }
      return;
    }
     const geodata= reponse.data.results[0];
       const responcemeteo= await axios.get(
    `https://api.open-meteo.com/v1/forecast?latitude=${geodata.latitude}&longitude=${geodata.longitude}&current=temperature_2m,precipitation,wind_speed_10m,cloud_cover,relative_humidity_2m`)
         
       const meteodata=responcemeteo.data.current

       meteoville.textContent= geodata.name;
           meteotemper.textContent=`${meteodata.temperature_2m} °C`;
             meteodescrption.textContent=`Nuages: ${meteodata.cloud_cover}% | Humidité: ${meteodata.relative_humidity_2m}%`
                meteohumudite.textContent=` Humidité: ${meteodata.relative_humidity_2m}%`
         meteopreciption.textContent= `Pluie: ${meteodata.precipitation} mm`;
          meteovent.textContent=`Vent: ${meteodata.wind_speed_10m} km/h`;
          if (meteoconseil) {
      meteoconseil.textContent = genererConseil(
        meteodata.temperature_2m,
        meteodata.precipitation,
        meteodata.wind_speed_10m
      );
    }
     } catch (error) {
      console.error("Erreur GET :", error);
      if (meteodescrption) {
      meteodescrption.textContent = "Erreur réseau : impossible de récupérer la météo.";
    }
    }

}




btnChercherMeteo.addEventListener("click", () => {
  getdonnee(villes.value);
});


getdonnee("Youssoufia")


