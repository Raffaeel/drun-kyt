

  
    //fazendo um objoto para mapear o son
    const sons = {
      "2": "shimbal.wav",
      "1": "caixa.wav",
      "0": "bumbo.wav",
      "7": "ataque1.wav",
      "4": "tom1.wav",
      "5": "tom2.wav",
      "9": "ataque2.wav",
      "3": "surdo.wav"
    };

    // Detecta tecla pressionada
    document.addEventListener("keydown", function(event) {
      if (sons[event.key]) {
        let audio = new Audio(sons[event.key]);
        audio.currentTime = 0; // 
        audio.play();
      }
    });
 

