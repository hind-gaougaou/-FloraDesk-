 
 import axios from "https://cdn.jsdelivr.net/npm/axios@1/dist/esm/axios.min.js";
 
 let plants = []


 let modifierajout=null 
async function getdata() {
  const responce = await fetch("../data/plantes.json");
  const plantes = await responce.json();
  return plantes;
}

async function init() {
  const reeldata = await getdata();
  console.log(reeldata);
      plants = reeldata.plants
   console.log(plants)
   updateKPIs()
  plants.forEach((plante) => {
    affichagecarte(plante);
  });

}
init();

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
});
  

//   enregistrement de plant

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (modifierajout) {
    modifierajout.name = nom.value;
    modifierajout.exposition = exposition.value;
    modifierajout.image = picture.value;
    modifierajout.category = categorie.value;
    modifierajout.price = price.value;
    modifierajout.quantity = quantite.value;
    modifierajout.scientificName = nom_scientific.value;
    modifierajout.watering = arrosage.value;
    modifierajout = null;
     
    liste.innerHTML =""
    plants.forEach((plt)=>{
       affichagecarte(plt)
       
    })
  } else {
  
    ajouteplante();
  }
updateKPIs()
  form.reset();
  formule.close();
});
  


//   fonction d'ajoute

function ajouteplante() {
  let nouvelle_plant = {
    category: categorie.value,
    exposition: exposition.value,
    image: picture.value,
    name: nom.value,
    price: price.value,
    quantity: quantite.value,
    scientificName: nom_scientific.value,
    watering: arrosage.value,
  };
       plants.push(nouvelle_plant)
       console.log( plants);
  affichagecarte(nouvelle_plant);
  updateKPIs()
}
  
const liste = document.querySelector("#plants-list");
   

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

      const nominp=plante.name.toLowerCase().includes(text)
        
        return nominp
        
    })
    liste.innerHTML = "";
   resultat.forEach((plante) => {
    affichagecarte(plante);
  });


  
     
  }

  // filtrer 
    
  function filtr(){
    
    const  selectcat = filtre.value.toLowerCase() 
        if(selectcat === "all" || selectcat === ""){
          return plants ;
       
    }
      const result = plants.filter((plante)=>{      
        const inputcat = plante.category.toLowerCase().includes(selectcat)  

        return inputcat

     
    })
    
    
           liste.innerHTML=""
   result.forEach((plante)=>{
    affichagecarte(plante)
   })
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

  liste.innerHTML = "";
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

  
  let totalQuantity = 0;
  let totalValue = 0;
  let criticalCount = 0;

  plants.forEach((plante) => {
    const qte = Number(plante.quantity) || 0;
    const prix = Number(plante.price) || 0;

    totalQuantity += qte;
    totalValue += qte * prix;

    if (qte <= 5) {
      criticalCount++;
    }
  });

  kpiReferences.textContent = nbReferences;
  kpiQuantity.textContent = totalQuantity;
  kpiValue.textContent = `${totalValue} DH`;
  kpiCritical.textContent = `${criticalCount} Action requise`;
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

async function getdonnee(ville) {
       if (!ville.trim()) return;
  
        
    try {
      
       const reponse = await axios.get( `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=en&format=json`);
      
       if (!reponse.data.results) {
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
     } catch (error) {
      console.error("Erreur GET :", error);
    }

}




btnChercherMeteo.addEventListener("click", () => {
  getdonnee(villes.value);
});

villes.addEventListener("click", () => {
  
    getdonnee(villes.value);
  
});

getdonnee("Youssoufia");




