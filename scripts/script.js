// Sélection du formulaire
const form = document.querySelector("#formCommande");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.querySelector("#nom").Value;
    const email = document.querySelector("#email").value;
    const produit = document.querySelector("#produit").value;

    if (nom === "" || email === "" || produit === "") {

    alert("Veuillez remplir tous les champs !");    
    
}else{
        alert("Merci " + nom + " ! Votre commande a été envoyée avec succès.");
        form.requestFullscreen();
    }
});