

const liste=document.querySelector("#plants-list")
export function affichagecarte(plante){

 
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
   liste.appendChild(cart)


}