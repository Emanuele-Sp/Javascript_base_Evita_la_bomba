// VARIABILI GLOBALI
let game = document.querySelector("#gioco")
let gameStop = document.querySelector("#gioco span");
let ul = document.querySelector("ul");
let random1 = Math.floor(Math.random()*16)
let random2 = Math.floor(Math.random()*25);
let random3 = Math.floor(Math.random()*36);
let counter = 0;
let counter2 = 0;
let newGame = document.querySelector("#new_game");
let numClick = document.querySelector("#fine p span");
let newPlay = document.querySelector("#new");
let campo1 = document.querySelector("#campo1");
let campo2 = document.querySelector("#campo2");
let campo3 = document.querySelector("#campo3");
let sceltaCampo = document.querySelector("#scelta_campo")
let scelta
let win = document.querySelector("#fine p")

// CAMPO -------  4 X 4 ---------
campo1.addEventListener("click", function(){
    scelta = 16
    document.querySelector("#scelta_campo").style.display = "none"
    game.style.display = "block"   
    console.log(random1)    
    campo16();  

    newPlay.addEventListener("click", function(){
        fine.style.display = "none"
        counter = 0
        gameStop.classList.remove("bloccaGioco")
        ul.innerHTML = ""
        random1 = Math.floor(Math.random()*16)
        console.log(random1)
        campo16();
    })
})
   
function campo16(){for (let i = 0; i < scelta; i++){

    // CREO LA GRIGLIA DI LI
    let li = document.createElement("li")
    li.classList.add("dim16")
    ul.appendChild(li)  
    
    //EVENTO CLICK
    li.addEventListener("click", handleclick); 
        
    function handleclick() {
        if (i == random1) {
            console.log("click");
            li.style.backgroundImage = "url(immagini/bomb.png)";
            counter++;
            console.log(counter);
            fine.style.display = "block";
            gameStop.classList.add("bloccaGioco");
            numClick.innerHTML = counter;
        } else {
            console.log("OK");
            li.style.backgroundImage = "url(immagini/rainbow.png)";
            counter++;
            console.log(counter);
    
            if (counter == 15) {
                fine.style.display = "block";
                gameStop.classList.add("bloccaGioco");
                win.innerHTML = "Hai vinto la partita";
                win.style.color = "red";
            }
        }
        li.removeEventListener("click", handleclick); 
    }
}}

// CAMPO -------  5 X 5 ---------
campo2.addEventListener("click", function(){
    scelta = 25
    document.querySelector("#scelta_campo").style.display = "none"
    game.style.display = "block"
    console.log(random1)
    console.log(random2)
    campo25();

    newPlay.addEventListener("click", function(){
        fine.style.display = "none"
        counter = 0
        gameStop.classList.remove("bloccaGioco")
        ul.innerHTML = ""
        random1 = Math.floor(Math.random()*16)
        random2 = Math.floor(Math.random()*25);
        console.log(random1)
        console.log(random2)
        campo25();
    })  
})

function campo25(){for (let i = 0; i < scelta; i++){

    // CREO LA GRIGLIA DI LI
    let li = document.createElement("li")
    li.classList.add("dim25")
    ul.appendChild(li)  
   
    //EVENTO CLICK    
    li.addEventListener("click", function(){  

        if ((i == random1) || (i == random2)){
            counter2++

            console.log("counter2 == " + counter2)
            li.style.backgroundImage = "url(immagini/bomb.png)"       
            counter++
            console.log(counter) 
           
            if(counter2 == 2){
                fine.style.display = "block" 
                gameStop.classList.add("bloccaGioco")
                numClick.innerHTML = counter   
                counter2 = 0
            }                    
        }else{
            console.log("OK")
            li.style.backgroundImage = "url(immagini/rainbow.png)"     
            counter++
            console.log(counter)  

            if (counter == 25){
                fine.style.display = "block"
                gameStop.classList.add("bloccaGioco")
                win.innerHTML = "Hai vinto la partita"
                win.style.color = "red"               
            }
        }    
            
    }, { once: true })
}}

// CAMPO -------  6 X 6 ---------

campo3.addEventListener("click", function(){
    scelta = 36
    document.querySelector("#scelta_campo").style.display = "none"
    game.style.display = "block"
    console.log(random1)
    console.log(random2)
    console.log(random3)
    campo36();

    newPlay.addEventListener("click", function(){
        random1 = Math.floor(Math.random()*16)
        random2 = Math.floor(Math.random()*25);
        random3 = Math.floor(Math.random()*36);
        console.log(random1)
        console.log(random2)
        console.log(random3)
        gameStop.classList.remove("bloccaGioco")
        ul.innerHTML = ""
        counter =0
        campo36();
    })
})

function campo36(){for (let i = 0; i < scelta; i++){

    // CREO LA GRIGLIA DI LI
    let li = document.createElement("li")
    li.classList.add("dim36")
    ul.appendChild(li)  
   
    //EVENTO CLICK
    li.addEventListener("click", function(){

        if ((i == random1) || (i == random2) || (i == random3)){
            counter2++
            console.log("click")
            li.style.backgroundImage = "url(immagini/bomb.png)"       
            counter++
            console.log(counter) 
             if(counter2 == 3){
                fine.style.display = "block" 
                gameStop.classList.add("bloccaGioco")
                numClick.innerHTML = counter  
                counter2 = 0 
            }                  
        }else{
            console.log("OK")
            li.style.backgroundImage = "url(immagini/rainbow.png)"     
            counter++
            console.log(counter)  

            if (counter == 36){
                fine.style.display = "block"
                gameStop.classList.add("bloccaGioco")
                win.innerHTML = "Hai vinto la partita"
                win.style.color = "red"               
            }
        }    
            
    }, { once: true })
}}

newGame.addEventListener("click", function(){
        location.reload();
})