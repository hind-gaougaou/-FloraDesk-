 
 async function  getdata() {
   const responce= await fetch("../data/plantes.json")
    const plantes = await responce.json()
   return plantes;
 }
   
  async function  init() {
     const reeldata= await getdata()
      console.log(reeldata)
    reeldata.plants.forEach((plante) => {
         affichagecarte(plante) ;
    });
 }
init()


 const btn_ajout=document.querySelector(".button-ajoute")

const formule=document.querySelector("#form-dialog")
  const btn_enregistre=document.querySelector("#enreg-dialog")
  const btn_annuler=document.querySelector("#close-dialog")
//   infos 
  const nom=document.querySelector("#name")
  const nom_scientific=document.querySelector("#scientificName")
  const categorie=document.querySelector("#category")
  const  exposition=document.querySelector("#exposition")
  const arrosage=document.querySelector("#watering")
const price=document.querySelector("#price")
  const picture=document.querySelector("#image")
  const quantite=document.querySelector("#quantity")

     btn_ajout.addEventListener("click",()=>{
     
    formule.showModal();
        
   })

   btn_annuler.addEventListener("click",()=>{
      formule.close()
   })

   const form = document.querySelector("#plant-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validation()) {
        ajouteplante();

        form.reset();
        formule.close();
    }
});

    function ajouteplante(){
      
        let nouvelle_plant={
            category:categorie.value,
            exposition:exposition.value,
            image:picture.value,
            name:nom.value,
             price:price.value,
             quantity:quantite.value,
             scientificName:nom_scientific.value,
             watering:arrosage.value,
        }
         
        affichagecarte(nouvelle_plant)
        
    }
 






const liste=document.querySelector("#plants-list")


 function affichagecarte(plante){


  const cart =document.createElement("article")
   cart.className="plant-card"

   const image=document.createElement("img")
   image.src=plante.image
   image.alt=plante.name

   const infos=document.createElement("div")
   infos.className="plant-info"

   const category=document.createElement("span")
   category.className="plant-category"
   category.textContent=plante.category


   


   const status=document.createElement("span")
   status.className="stock-status"
   status.textContent=plante.exposition
   
   const title=document.createElement("h3")
     title.textContent=plante.name

   const seinc_title=document.createElement("p")
   seinc_title.className="scientific-name"
   seinc_title.textContent=plante.scientificName
const quantit=document.createElement("p")
   const prix=document.createElement("p")
   quantit.textContent="Quantité : " +plante.quantity
   prix.textContent= "Prix unitaire : " +plante.price+" DH"

   const modifier=document.createElement("button")
   modifier.className="btn-modifier"
   modifier.type="button"
   modifier.textContent="Modifier"

    const supprimer=document.createElement("button")
   supprimer.className="btn-supprimer"
   supprimer.type="button"
   supprimer.textContent="Supprimer"


  

  infos.append(category,status,title,seinc_title,quantit,prix,modifier,supprimer)
   cart.append(image,infos)
 
   liste.appendChild(cart);

}
