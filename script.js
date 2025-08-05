// --- Story Data ---


const story = {
  startScene: 'start',
  scenes: {
    start: {
      text: `Welcome to Extreme Mode!
      
In "Detective Mystery: Mansion of Lies," your cunning, wit, and decisions will decide the fate of all. Will you untangle the web of lies or fall victim to the house's deadly secrets? 



- Choose "Start Game" to begin your investigation.
- Explore, interrogate, and hunt for clues.
- Multiple, twisted endings await...



Good luck, Detective.`,
      choices: [
        { text: "Start Game", next: "alley" },
        { text: "Instructions", next: "instructions" }
      ],
      clues: [],
      log: "Game started."
    },


    instructions: {
      text: `Instructions:



- Read all narrative and dialogue carefully.
- Click on choices to act—some appear only if you discover the right clue.
- Clues and your actions change the story and ending.
- Use the Save/Load buttons to preserve your progress.
- Watch clues/achievements at the bottom.
- Try to unlock every ending and secret!



Return to Main Menu when ready.`,
      choices: [
        { text: "Back to Main Menu", next: "start" }
      ],
      clues: [],
      log: "Read instructions."
    },


    alley: {
      text: "It's midnight beside the ancient Kinsley Mansion. A body lies cold. A nervous hotel manager paces nearby, glancing at you.",
      portrait: "detective.png",  // replace with your image file
      speaker: "Detective",
      choices: [
        { text: "Inspect the body", next: "inspect_body" },
        { text: "Confront the hotel manager", next: "question_manager" },
        { text: "Watch for suspicious movement", next: "danger_scene" }
      ],
      clues: [],
      log: "You arrive at the alley."
    },


    danger_scene: {
      text: "You see a shadowy figure reach for a weapon! Decide quickly:",
      timer: 8,
      choices: [
        { text: "Dodge left", next: "safe_scene" },
        { text: "Stand your ground", next: "injured_scene" }
      ],
      clues: [],
      log: "Faced a sudden threat."
    },
    safe_scene: {
      text: "You quickly dodge and avoid harm. The tension eases for now.",
      choices: [
        { text: "Catch your breath", next: "alley" }
      ],
      clues: [],
      log: "You dodged successfully."
    },
    injured_scene: {
      text: "You stand your ground but get grazed. Your vision blurs as the attacker escapes.",
      choices: [
        { text: "Find medical help", next: "hospital" },
        { text: "Pursue the attacker", next: "danger_scene" }
      ],
      clues: [],
      log: "You got injured."
    },
    hospital: {
      text: "At the hospital, a nurse patches you up. You resolve to catch the culprit no matter what.",
      choices: [
        { text: "Return to the mansion", next: "alley" }
      ],
      clues: [],
      log: "Recovered at hospital."
    },


    inspect_body: {
      text: "You find a strange silver locket clenched in the victim's hand, bearing an engraving you don't recognize.",
      choices: [
        { text: "Pocket the locket and head to the mansion entrance", next: "mansion_entry", addClue: "Silver Locket" },
        { text: "Examine the body further", next: "examine_body" }
      ],
      clues: ["Silver Locket"],
      log: "Discovered a silver locket on the victim."
    },
    examine_body: {
      text: "Besides the locket, you spot fresh mud on the victim’s shoes, unusual for a city street.",
      choices: [
        {
          text: "Take note of the mud and proceed to mansion entrance",
          onClick: () => {
            document.getElementById("sfx-action").play().catch(() => {});
            inventory.add("Mud on shoes");
            renderScene("mansion_entry");
          }
        },
        { text: "Ignore and proceed to mansion entrance", next: "mansion_entry" }
      ],
      clues: [],
      log: "Observed muddy shoes on the victim."
    },


    mansion_entry: {
      text: "The mansion door is ajar. Inside, dim light flickers; footsteps echo. The hotel manager appears suddenly, his face pale.",
      choices: [
        { text: "Question the manager firmly", next: "question_manager" },
        { text: "Search the hallway quietly", next: "search_hallway" },
        { text: "Go to the gallery", next: "gallery" }
      ],
      clues: [],
      log: "Entered the mansion, saw the manager."
    },
    search_hallway: {
      text: "You quickly glance around the grand hallway. Dust motes dance in the dim light. Nothing immediately stands out. You decide to approach the manager.",
      choices: [
        { text: "Approach the manager", next: "question_manager" }
      ],
      clues: [],
      log: "Searched the hallway."
    },


    question_manager: {
      text: 'The manager stammers: "I swear, I last saw the victim hours ago at dinner... but... I heard loud noises later."',
      portrait: "manager.png",  // replace with your image file
      speaker: "Hotel Manager",
      choices: [
        { text: "Trust him about his alibi", next: "manager_alibi" },
        { text: "Distrust him and search his office", next: "search_manager_office" }
      ],
      clues: [],
      log: "Questioned the hotel manager."
    },


    manager_alibi: {
      text: "You notice inconsistencies in his story: he claims to have been in the kitchen, but staff deny seeing him.",
      choices: [
        { text: "Confront him with this", next: "manager_confession" },
        { text: "Let him talk and listen for slip-ups", next: "manager_distracted" }
      ],
      clues: [],
      log: "Caught the manager in an inconsistent alibi."
    },


    manager_confession: {
      text: 'Under pressure, the manager confesses to arguing with the victim over unpaid debts. But denies involvement in the murder.',
      choices: [
        { text: "Press for the truth", next: "grand_reveal" },
        { text: "Investigate other suspects", next: "explore_other_rooms" }
      ],
      clues: [],
      log: "Manager partially confessed to conflict."
    },


    manager_distracted: {
      text: "While he talks nervously, you spot a crumpled photo on his desk showing the victim with a mysterious man wearing a cravat.",
      choices: [
        { text: "Ask about the man", next: "ask_cravat_man" },
        { text: "Pocket the photo and keep questioning", next: "manager_confession", addClue: "Photo: Victim and Cravat" }
      ],
      clues: ["Photo: Victim and Cravat"],
      log: "Discovered mysterious photo."
    },


    ask_cravat_man: {
      text: 'The manager grows defensive: "I don’t know who you\'re talking about!"',
      choices: [
        { text: "Search the mansion for the man", next: "find_cravat_man" },
        { text: "Return to manager’s office", next: "search_manager_office" }
      ],
      clues: [],
      log: "Manager dodged questions about cravat man."
    },


    find_cravat_man: {
      text: "You search through the mansion, looking for anyone matching the description from the photo. You hear faint whispers coming from the study.",
      choices: [
        { text: "Investigate the study", next: "reveal_study" },
        { text: "Check the cellar instead", next: "cellar_scene" }
      ],
      clues: [],
      log: "Searching for the cravat man."
    },


    search_manager_office: {
      text: "Hidden away in a drawer, you find a diary revealing the victim was blackmailing the manager over a secret.",
      choices: [
        { text: "Read more of the diary", next: "read_diary" },
        { text: "Keep the diary and continue searching", next: "explore_other_rooms", addClue: "Diary: Blackmail Secret" }
      ],
      clues: ["Diary: Blackmail Secret"],
      log: "Found diary exposing blackmail."
    },


    read_diary: {
      text: "The diary speaks of a forbidden affair, financial troubles, and a promise of silence—there’s more than meets the eye.",
      choices: [
        { text: "Confront the manager with the diary", next: "manager_confession" },
        { text: "Look for clues related to the affair", next: "investigate_affair" }
      ],
      clues: [],
      log: "Revealed deeper motive from diary."
    },


    investigate_affair: {
      text: "You discreetly try to find evidence of the affair. You learn the victim was often seen meeting someone in the hidden garden.",
      choices: [
        { text: "Go to the hidden garden", next: "hidden_garden" },
        { text: "Continue searching other rooms", next: "explore_other_rooms" }
      ],
      clues: ["Affair Rumor"],
      log: "Investigated the affair rumor."
    },


    hidden_garden: {
      text: "In the hidden garden, you find a used cigarette butt that doesn't match the victim's brand, and a crumpled love letter mentioning 'our secret rendezvous' and 'K.M.'.",
      choices: [
        { text: "Collect the items and return to the mansion", next: "explore_other_rooms", addClue: "Unknown Cigarette" },
        { text: "Wait to see if anyone shows up", next: "wait_in_garden" }
      ],
      clues: [],
      log: "Found items in hidden garden."
    },


    wait_in_garden: {
      text: "You wait for what seems like an eternity. Just as you are about to leave, the maid quietly enters the garden, looking around nervously.",
      choices: [
        { text: "Confront the maid here", next: "confront_maid" },
        { text: "Hide and observe her", next: "observe_maid" }
      ],
      clues: [],
      log: "Waited in the garden and saw the maid."
    },


    confront_maid: {
      text: "The maid jumps, startled. Her initial shock quickly turns into a cold, calculating stare. 'You shouldn't be here,' she states.",
      choices: [
        { text: "Ask about K.M. from the letter", next: "maid_km_question", needsClue: "Unknown Cigarette" },
        { text: "Accuse her of the murder", next: "grand_reveal" }
      ],
      clues: [],
      log: "Confronted the maid."
    },


    maid_km_question: {
      text: "The maid's eyes widen slightly. 'K.M.? Never heard of anyone by that name,' she says, but her hand twitches towards her pocket.",
       portrait: "maid.png",  // replace with your image file
      speaker: "Maid",
      choices: [
        { text: "Force her to show you what's in her pocket", next: "maid_pocket" },
        { text: "Let it go for now, explore other rooms", next: "explore_other_rooms" }
      ],
      clues: [],
      log: "Questioned maid about K.M."
    },


    maid_pocket: {
      text: "You quickly grab her hand. She drops a silver key with the initial 'K' engraved on it. It seems to unlock a small, ornate box.",
      choices: [
        { text: "Take the key and leave her", next: "explore_other_rooms", addClue: "Key with 'K'" }
      ],
      clues: ["Key with 'K'"],
      log: "Found key on maid."
    },


    observe_maid: {
      text: "You hide as the maid paces, muttering to herself. You hear her say, 'He's going to ruin everything if he keeps digging.' Then she quickly hides something under a loose flagstone.",
      choices: [
        { text: "Wait for her to leave, then check under the flagstone", next: "flagstone_discovery" },
        { text: "Confront her now", next: "confront_maid" }
      ],
      clues: [],
      log: "Observed the maid."
    },


    flagstone_discovery: {
      text: "Under the flagstone, you find a small, intricately carved wooden box. It requires a specific key to open.",
      choices: [
        { text: "Try to open with 'Key with K'", next: "open_box_with_key", needsClue: "Key with 'K'" },
        { text: "Leave it for now and explore other rooms", next: "explore_other_rooms" }
      ],
      clues: ["Wooden Box"],
      log: "Discovered hidden box."
    },


    open_box_with_key: {
      text: "The key fits! Inside the box, you find a detailed ledger outlining illegal gambling debts, with the victim's name prominently at the top, and surprisingly, the maid's name as a major creditor. It also details large payments from the 'Cravat Man'.",
      choices: [
        { text: "This changes everything! Go confront the cravat man.", next: "confront_cravat_man" }
      ],
      clues: ["Gambling Ledger"],
      log: "Opened box, found gambling ledger."
    },


    explore_other_rooms: {
      text: "You walk through the mansion’s dark corridors, each room holding silent secrets. Something catches your eye in the library.",
      choices: [
        { text: "Investigate the library", next: "library_scene" },
        { text: "Head to the wine cellar", next: "cellar_scene" }
      ],
      clues: [],
      log: "Exploring mansion rooms."
    },


    library_scene: {
      text: "In the library, you discover a torn letter ominously hinting ‘the will will decide all’.",
      choices: [
        { text: "Take the letter", next: "cellar_scene", addClue: "Torn Will Letter" },
        { text: "Ignore and search the cellar", next: "cellar_scene" }
      ],
      clues: ["Torn Will Letter"],
      log: "Found torn letter in library."
    },


    cellar_scene: {
      text: "In the damp wine cellar, shadows dance as you spot the cravat man rearranging bottles nervously.",
      choices: [
        { text: "Confront him", next: "confront_cravat_man" },
        { text: "Observe silently", next: "eavesdrop_cravat_man" }
      ],
      clues: [],
      log: "Encountered the cravat man in cellar."
    },


    confront_cravat_man: {
      text: 'You catch him red-handed: "Fine, yes, I was here... but I didn’t kill anyone," he insists.',
      portrait:"cravat_man.png",
      speaker: "Cravat Man",
      choices: [
        { text: "Search him for weapons", next: "search_cravat_man" },
        { text: "Press for motive", next: "cravat_motive" }
      ],
      clues: [],
      log: "Confronted the cravat man."
    },


    search_cravat_man: {
      text: "You find a hidden dagger stained faintly with blood and a note reading 'No loose ends.'",
      choices: [
        { text: "Accuse him of the murder", next: "ending_accuse_cravat" },
        { text: "Keep searching", next: "explore_other_rooms", addClue: "Bloody Dagger" }
      ],
      clues: ["Bloody Dagger"],
      log: "Found bloody dagger on cravat man."
    },


    cravat_motive: {
      text: "He claims the victim ruined his reputation, but others rumored the affair with the victim was mutual.",
      choices: [
        { text: "Demand names of accomplices", next: "secret_reveal" },
        { text: "Leave to investigate further", next: "explore_other_rooms" }
      ],
      clues: [],
      log: "Learned motive from cravat man."
    },


    eavesdrop_cravat_man: {
      text: "You hide and listen. The Cravat Man is on the phone, 'The ledger is gone! She must have it. We need to find her before she talks to anyone.' He sounds desperate.",
      choices: [
        { text: "Confront him now", next: "confront_cravat_man" },
        { text: "Look for the maid", next: "find_maid" }
      ],
      clues: [],
      log: "Eavesdropped on Cravat Man."
    },


    find_maid: {
      text: "You find the maid near the kitchen, looking agitated. Her phone rings; she glances at it nervously, then puts it away.",
      choices: [
        { text: "Confront the maid with new info", next: "confront_maid_after_eavesdrop", needsClue: "Gambling Ledger" },
        { text: "Confront her directly", next: "confront_maid" }
      ],
      clues: [],
      log: "Found the maid."
    },


    confront_maid_after_eavesdrop: {
      text: "You present the gambling ledger. The maid's face drains of color. 'It was his idea!' she shrieks, pointing to the Cravat Man. 'He killed him for the will, and I just helped hide the evidence!'",
      choices: [
        { text: "Arrest them both!", next: "ending_true_justice" }
      ],
      clues: [],
      log: "Maid confesses, implicates Cravat Man."
    },


    confront_maid: {
      text: 'The maid attacks! You narrowly survive but the case remains unsolved. As you lie wounded, shadows creep closer... (Bad Ending)',
      choices: [],
      achievement: "Bad Ending",
      log: "Maid attacked you. Case unsolved."
    },


    secret_reveal: {
      text: "Before he can reply, the maid appears in the doorway, eyes cold. ‘You know too much,’ she says.",
      choices: [
        { text: "Attempt to defend yourself", next: "ending_maids_attack" },
        { text: "Try to escape", next: "ending_escape_attempt" }
      ],
      clues: [],
      log: "Confronted by maid."
    },


    grand_reveal: {
      text: "You present all your collected clues. The suspects break down, their guilt plain.",
       portrait: "unknown.png",  // replace with your image file
      speaker: "Detective",
      choices: [
        { text: "Accuse manager only", next: "ending_frame_manager" },
        { text: "Accuse both (if clues support)", next: "ending_true_justice", needsClue: "Gambling Ledger" },
        { text: "Accuse Cravat Man only", next: "ending_accuse_cravat" }
      ],
      log: "Showdown with the suspects."
    },


    reveal_study: {
      text: "At the study door you hear voices—it's the cravat man, on the phone, panicking. He notices you!",
      choices: [
        { text: "Chase and tackle him", next: "ending_chase" },
        { text: "Listen in carefully", next: "eavesdrop_study" }
      ],
      log: "Approached the study.",
      clues: []
    },


    eavesdrop_study: {
      text: "You catch a vital clue: a whispered threat about 'the second will' and 'unfinished business'. You find a hidden passage nearby.",
      choices: [
        { text: "Explore hidden passage", next: "secret_corridor2" },
        { text: "Reveal yourself and confront", next: "grand_reveal" }
      ],
      log: "Eavesdropped outside the study.",
      clues: ["Threat: The Second Will"]
    },


    secret_corridor2: {
      text: "Through the passage, you overhear the cravat man confessing the murder to an accomplice—it's the maid! You record the confession.",
      choices: [
        { text: "Expose both suspects", next: "ending_twist" }
      ],
      log: "Discovered conspiracy via secret corridor.",
      clues: ["Maid: Accomplice"]
    },



    // ---- Ending Scenes ----



    ending_twist: {
      text: "With your evidence, both the maid and cravat man confess. But as the police arrest them, you find a note—suggesting an even darker mastermind remains free. The story ends with a chilling threat to you. (Twisted Ending: The Game Never Ends...)",
      choices: [],
      achievement: "Twisted Ending",
      log: "Unlocked Twisted Ending!"
    },



    ending_true_justice: {
      text: "All your evidence aligns! The manager's blackmail, the maid's gambling debts, and the cravat man's greed. You've uncovered a true conspiracy. Justice is served! (True Ending)",
      choices: [],
      achievement: "True Justice",
      log: "Achieved true justice."
    },



    ending_accuse_cravat: {
      text: "Your accusation holds up as police find matching evidence. The cravat man is taken away. The mystery seems solved, but the locket still weighs on your mind... (Good Ending)",
      choices: [],
      achievement: "Solved the Case",
      log: "Accused cravat man and solved case."
    },



    ending_maids_attack: {
      text: "The maid attacks! You narrowly survive but the case remains unsolved. As you lie wounded, shadows creep closer... (Bad Ending)",
      choices: [],
      achievement: "Bad Ending",
      log: "Maid attacked you. Case unsolved."
    },



    ending_escape_attempt: {
      text: "You flee the mansion, heart pounding. Outside, the night air is heavy with doubt. The killer remains at large. (Open Ending)",
      choices: [],
      achievement: "Escape Ending",
      log: "Escaped without solving the case."
    },



    ending_frame_manager: {
      text: "You accuse the manager. He is arrested—but something nags at you. Did you really catch the right killer? The maid smirks in the shadows. (Red Herring Ending)",
      choices: [],
      achievement: "Red Herring Ending",
      log: "Framed the manager."
    },



    ending_chase: {
      text: "You chase the cravat man through the tunnels. It ends in a dramatic fight under the old fountain, with the true villain unmasked! (Action Ending)",
      choices: [],
      achievement: "Heroic Chase",
      log: "Chased the suspect."
    }
  }
};


// --- Globals ---
const achievements = new Set();
let historyLog = [];
let inventory = new Set();
let currentScene = story.startScene;


let timer = null;
let timerSeconds = 0;


// --- Elements ---
const dialogueBox = document.getElementById("dialogue-box");
const dialogueLog = document.getElementById("dialogue-log");
const choicesBox = document.getElementById("choices-box");
const cluesBox = document.getElementById("clues-box");
const achievementsBox = document.getElementById("achievements-box");
const mainMenu = document.getElementById("main-menu");
const timerBox = document.getElementById("timer-box");
const portraitImg = document.getElementById("portrait-img");
const bgMusic = document.getElementById("bg-music");
const sfxClue = document.getElementById("sfx-clue");
const sfxAction = document.getElementById("sfx-action");


// --- Save/Load ---
function saveGame() {
  try {
    const saveData = {
      currentScene,
      inventory: Array.from(inventory),
      achievements: Array.from(achievements),
      historyLog
    };
    localStorage.setItem("detective_save", JSON.stringify(saveData));
    alert("Game Saved!");
  } catch (err) {
    alert("Saving not supported. (" + err + ")");
  }
}


function loadGame() {
  try {
    const data = JSON.parse(localStorage.getItem("detective_save") || "{}");
    if (!data.currentScene) return alert("No save found.");
    currentScene = data.currentScene;
    inventory = new Set(data.inventory || []);
    achievements.clear();
    (data.achievements || []).forEach(a => achievements.add(a));
    historyLog = data.historyLog || [];
    renderScene(currentScene);
  } catch (err) {
    alert("Couldn't load game. (" + err + ")");
  }
}


function restartGame() {
  currentScene = story.startScene;
  inventory.clear();
  achievements.clear();
  historyLog = [];
  renderScene(currentScene);
}


// --- Render Scene ---
function renderScene(sceneKey) {
  const scene = story.scenes[sceneKey];
  if (!scene) {
    dialogueBox.textContent = "An error occurred: Scene not found.";
    choicesBox.innerHTML = `<button onclick="restartGame()">Restart</button>`;
    return;
  }
  currentScene = sceneKey;


  // Portrait handling
  if (scene.portrait) {
    portraitImg.src = scene.portrait;  // must match your asset filenames exactly
    portraitImg.alt = scene.speaker || "Suspect";
    portraitImg.style.display = "inline";
  } else {
    portraitImg.style.display = "none";
  }


  // Clear timer and hide
  if (timer) clearInterval(timer);
  timerBox.style.display = "none";


  // Handle clues
  if (scene.clues) {
    scene.clues.forEach(c => {
      if (!inventory.has(c)) sfxClue.play?.().catch(() => {});
      inventory.add(c);
    });
  }
  if (scene.addClue && !inventory.has(scene.addClue)) {
    inventory.add(scene.addClue);
    sfxClue.play?.().catch(() => {});
  }


  // Dialogue log
  if (scene.log && historyLog[historyLog.length - 1] !== scene.log) {
    historyLog.push(scene.log);
  }


  // Achievements
  if (scene.achievement) achievements.add(scene.achievement);


  // UI visibility for menu screens
  if (sceneKey === "start" || sceneKey === "instructions") {
    mainMenu.style.display = "block";
    cluesBox.style.display = "none";
    achievementsBox.style.display = "none";
    dialogueLog.style.display = "none";
    timerBox.style.display = "none";
  } else {
    mainMenu.style.display = "none";
    cluesBox.style.display = "block";
    achievementsBox.style.display = "block";
    dialogueLog.style.display = "block";
  }


  // Update dialogue log display
  dialogueLog.innerHTML = historyLog.slice(-6).map(l => `<div>• ${l}</div>`).join("");


  // Update clues and achievements display
  cluesBox.innerHTML = "<strong>Clues:</strong> " + (Array.from(inventory).join(", ") || "None");
  achievementsBox.innerHTML = "<strong>Achievements:</strong> " + (Array.from(achievements).join(", ") || "None");


  // Typing animation for main dialogue text
  let i = 0, txt = scene.text, typingInterval = 20;
  dialogueBox.textContent = "";
  clearInterval(dialogueBox._typehint);
  dialogueBox._typehint = setInterval(() => {
    if (i < txt.length) {
      dialogueBox.textContent += txt[i++];
    } else {
      clearInterval(dialogueBox._typehint);
    }
  }, typingInterval);


  // Render choices buttons
  choicesBox.innerHTML = "";
  if (!scene.choices || !scene.choices.length) {
    // No choices? Show restart button
    const btn = document.createElement("button");
    btn.textContent = "Restart";
    btn.onclick = restartGame;
    choicesBox.appendChild(btn);
  } else {
    scene.choices.forEach(choice => {
      const btn = document.createElement("button");
      btn.textContent = choice.text;
      // Disable button if needs clue is not found
      if (choice.needsClue && !inventory.has(choice.needsClue)) {
        btn.disabled = true;
        btn.title = `Find the clue: ${choice.needsClue}`;
      }
      btn.onclick = () => {
        if (choice.onClick) {
          choice.onClick();
          return;
        }
        if (!choice.next || !story.scenes[choice.next]) {
          alert(`Invalid scene: ${choice.next} not found.`);
          return;
        }
        sfxAction.play?.().catch(() => {});
        renderScene(choice.next);
      };
      if (choice.addClue) btn.classList.add("clue-glow");
      choicesBox.appendChild(btn);
    });
  }


  // Timer countdown for timed decisions
  if (scene.timer && scene.choices && scene.choices.length > 1) {
    timerSeconds = scene.timer;
    timerBox.textContent = `⏳ Time left: ${timerSeconds}s`;
    timerBox.style.display = "block";
    timer = setInterval(() => {
      timerSeconds--;
      timerBox.textContent = `⏳ Time left: ${timerSeconds}s`;
      if (timerSeconds <= 0) {
        clearInterval(timer);
        // Auto-select first available choice
        for (let child of choicesBox.children) {
          if (!child.disabled) {
            child.click();
            break;
          }
        }
      }
    }, 1000);
  }
}


// --- Music and Controls ---
let musicStarted = false;
document.getElementById("music-btn").onclick = () => {
  if (!musicStarted) {
    bgMusic.volume = 0.15;
    bgMusic.play().catch(() => {});
    musicStarted = true;
    return;
  }
  if (bgMusic.paused) {
    bgMusic.volume = 0.15;
    bgMusic.play().catch(() => {});
  } else {
    bgMusic.pause();
  }
};


document.getElementById("save-btn").onclick = saveGame;
document.getElementById("load-btn").onclick = loadGame;
document.getElementById("restart-btn").onclick = restartGame;


window.restartGame = restartGame;


// Initialize game on page load
window.addEventListener('DOMContentLoaded', () => {
  renderScene(currentScene);
}); 