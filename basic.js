 
    let spellArea = document.getElementById("spellArea");


    let countdownTimer;

    generateButton.addEventListener("click", () => {
      clearInterval(countdownTimer);
    

      const ingredients = Array.from(ingredientsList.children)
        .map(item => item.textContent);
    
      const selectedIngredient =
        ingredients[Math.floor(Math.random() * ingredients.length)];

      let countdown = 3;
      spellArea.textContent = `Casting spell in ${countdown}...`;

      countdownTimer = setInterval(() => {
        countdown--;

        if (countdown > 0) {
          spellArea.textContent = `${countdown}...`;
        } else {
          clearInterval(countdownTimer);
          spellArea.textContent = ` ${selectedIngredient}!`;
        
    
        }
      }, 1000);

    });

   document.getElementById("resetButton").addEventListener("clock",() =>{
    clearInterval(countdownTimer);
    spellArea.textContent = "";
    spellArea.style.backgroundColor = "transparent"
   });

    
