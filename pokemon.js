    // DATA
    const pokemonStats = [
      { type: "Zubat" },
      { type: "Oddish" },
      { type: "Geodude" },
      { type: "Slowpoke" }
    ];

    const moves = [
      { move: "Slam",     basedmg: 5 },
      { move: "Headbutt", basedmg: 4 },
      { move: "Tackle",   basedmg: 3 },
      { move: "Rest",      basedmg: 0 }
    ];

    // STATE
    let wildPokemonid, wildPokemonLevel, wildPokemonHealth, moveid;
    let pokemonHealth = 20;
    let playerTurn = false;
    let battleOver = false;
    
    const PLAYER_MAX_HP = 25;
    let wildMaxHp;

    // UI HELPERS
    function log(msg) {
      const logBox = document.getElementById("log");
      logBox.innerHTML += `<div>${msg}</div>`;
      logBox.scrollTop = logBox.scrollHeight;
    }

    function updateStats() {
      document.getElementById("wild-name").textContent = pokemonStats[wildPokemonid].type;
      document.getElementById("wild-level").textContent = wildPokemonLevel;
      document.getElementById("wild-hp").textContent = Math.max(0, wildPokemonHealth);
      document.getElementById("player-hp").textContent = Math.max(0, pokemonHealth);
      updateHealthBars();
    }

    function setButtonsDisabled(disabled) {
      document.querySelectorAll("#moves button").forEach(b => b.disabled = disabled);
    }

    // GAME LOGIC
    function randomInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function startFight() {
      pokemonHealth = PLAYER_MAX_HP;
      battleOver = false;
      wildPokemonid    = randomInt(0, pokemonStats.length - 1);
      wildPokemonLevel = randomInt(1, 6);
      wildPokemonHealth = randomInt(wildPokemonLevel*2 + 3, wildPokemonLevel*2 + 8);
      wildMaxHp = wildPokemonHealth;

      moveid = randomInt(0, moves.length - 1);

      document.getElementById("log").innerHTML = "";
      document.getElementById("restart").style.display = "none";
      setButtonsDisabled(false);
      updateStats();

      log(`🌿 A wild <b>${pokemonStats[wildPokemonid].type}</b> appears!`);
      log(`📊 Level ${wildPokemonLevel} | HP: ${wildPokemonHealth}`);
      log(`👆 Choose your move!`);
    }

    function useMove(moveIndex) {
      if (battleOver) return;

      // Player attacks
      const playerDamage = randomInt(1, moves[moveIndex].basedmg + 2);
      wildPokemonHealth -= playerDamage;
      log(`🧢 You use <b>${moves[moveIndex].move}</b> — deals ${playerDamage} damage!`);
      updateStats();

      if (wildPokemonHealth <= 0) {
        log(`💀 <b>${pokemonStats[wildPokemonid].type}</b> fainted! You win!`);
        endBattle();
        return;
      }

      // Wild pokemon attacks back
      setButtonsDisabled(true);
      setTimeout(() => {
        moveid = randomInt(0, moves.length - 1);
        const wildDamage = randomInt(1, moves[moveid].basedmg + 2);
        pokemonHealth -= wildDamage;
        log(`🐉 <b>${pokemonStats[wildPokemonid].type}</b> uses ${moves[moveid].move} — deals ${wildDamage} damage!`);
        updateStats();

        if (pokemonHealth <= 0) {
          log(`💀 Your Pokemon fainted! You lose!`);
          endBattle();
        } else {
          log(`👆 Choose your next move!`);
          setButtonsDisabled(false);
        }
      }, 800);
    }

    function updateHealthBars() {
        const playerPercent = Math.max(0, (pokemonHealth / PLAYER_MAX_HP) * 100);
        const wildPercent = Math.max(0, (wildPokemonHealth / wildMaxHp) * 100);
        
        const playerBar = document.getElementById("player-hp-bar");
        playerBar.style.width = playerPercent + "%";
        playerBar.style.background = getBarColor(playerPercent);

        const wildBar = document.getElementById("wild-hp-bar");
        wildBar.style.width = wildPercent + "%";
        wildBar.style.background = getBarColor(wildPercent);
    }

    function getBarColor(percent) {
        if (percent > 50) {return "#4caf50"}; // green
        if (percent > 20) {return "#ff9800"}; // orange
        return "#f44336"; // red
    }

    function endBattle() {
      battleOver = true;
      setButtonsDisabled(true);
      document.getElementById("restart").style.display = "block";
    }

    // Start on load
    startFight();