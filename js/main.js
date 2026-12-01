import { getdata} from "./plants.js";
import { affichagecarte } from "./ui.js";

async function init() {
     const reeldata= await getdata()
     console.log(reeldata)
     reeldata.plants.forEach((plante) => {
    affichagecarte(plante);
});
}
init()

