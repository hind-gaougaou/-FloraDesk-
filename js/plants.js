export async function  getdata() {
   const responce= await fetch("../data/plantes.json")
   const plantes = await responce.json()
   return plantes;
    
}