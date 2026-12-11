const produits=[
  {nom:"Baguette traditionnelle",prix:1.2},
  {nom:"Pain aux céréales",prix:3.5},
  {nom:"Pain de campagne",prix:4.2},
  {nom:"Croissant au beurre",prix:1.3},
  {nom:"Pain au chocolat",prix:1.4},
  {nom:"Éclair au café",prix:2.5},
  {nom:"Brioche",prix:3.8},
  {nom:"Tarte aux pommes (6 parts)",prix:12}
  ];

const conteneurProduits=document.getElementById("produits");

function formaterPrix(valeur){
  return valeur.toFixed(2).replace(".",",")+"\u00A0€";
}

function afficherProduits(){
  for(const p of produits){
    const ligne= document.createElement("div");
    const nom= document.createElement("span");
    nom.textContent= p.nom + " : " + formaterPrix(p.prix);
    ligne.appendChild(nom);

    ligne.className = "produit";
    
    const bouton=document.createElement("button");
    bouton.textContent="Ajouter";
    bouton.className="ajouter";
    bouton.addEventListener("click",function(){
      ajouterALaCommande(p);
    });

    ligne.appendChild(bouton);
    conteneurProduits.appendChild(ligne);
  }
}
const sauvegarde=localStorage.getItem("commande");
const commande=sauvegarde ? JSON.parse(sauvegarde):[];
const listeCommande=document.getElementById("commande");
const totalElement=document.getElementById("total");

function sauvegarderCommande(){
  localStorage.setItem("commande",JSON.stringify(commande));
}

function ajouterALaCommande(produit){
const ligne=commande.find(function(article){
  return article.nom===produit.nom;
});

  if(ligne){
  ligne.quantite++;
}else{
  commande.push({nom: produit.nom, prix: produit.prix, quantite: 1});
}

  sauvegarderCommande();
afficherCommande();
}

function retirerDeLaCommande(article){
  article.quantite--;

  if(article.quantite===0){
    const position=commande.indexOf(article);
    commande.splice(position,1);
  }

  sauvegarderCommande();
  afficherCommande();
}

function afficherCommande(){
  listeCommande.innerHTML="";
  let total=0;

  for(const article of commande){
    const li =document.createElement("li");
    const sousTotal=article.prix*article.quantite;
    li.textContent=article.nom + " × "+ article.quantite +" : "+ formaterPrix(sousTotal);

    const boutonMoins=document.createElement("button");
    boutonMoins.textContent="-";
    boutonMoins.className="ajouter moins";
    boutonMoins.addEventListener("click", function(){
      retirerDeLaCommande(article);
    });
    li.appendChild(boutonMoins);
    listeCommande.appendChild(li);
    total=total+sousTotal;
    
  }
  totalElement.textContent=" Total : "+ formaterPrix(total);
}

  afficherProduits();

document.getElementById("vider").addEventListener("click",function(){
  commande.length=0;
  sauvegarderCommande();
  afficherCommande();
});


  

