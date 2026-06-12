//setting up
var johnny5 = require("johnny-five"); //loads j5
var board = new johnny5.Board(); //connects arduino
var player = require("play-sound")({}); //loads sound player

//creating audio libraries
var drumFiles = [ //adds drum files
  "./instruments/drums/stru_drum1.wav",
  "./instruments/drums/stru_drum2.wav",
  "./instruments/drums/stru_drum3.wav",
  "./instruments/drums/stru_drum4.wav",
  "./instruments/drums/stru_drum5.wav",
  "./instruments/drums/stru_drum6.wav",
];
var bassFiles = [ //adds bass files
  "./instruments/bass/stru_bass1.wav",
  "./instruments/bass/stru_bass2.wav",
  "./instruments/bass/stru_bass3.wav",
];
var melody1File = "./instruments/melody/stru_med1.wav"; //adds 1st melody
var melody2File = "./instruments/melody/stru_med2.wav"; //adds 2nd melody
var melody3File = "./instruments/melody/stru_med3.wav"; //adds 3nd melody
var melody4File = "./instruments/melody/stru_med4.wav"; //adds 4nd melody
var melody5File = "./instruments/melody/stru_med5.wav"; //adds 5nd melody

var sfx1File = "./instruments/sfx/stru_sfx1.wav" //adds 1st sfx
var sfx2File = "./instruments/sfx/stru_sfx2.wav" //adds 2nd sfx


//setting insturment states
let currentDrum = 0; //starts at 1st track
let currentBass = 0;

let drum = null; //stores variables for sounds
let bass = null;
let melody1 = null;
let melody2 = null;
let melody3 = null;
let melody4 = null;
let melody5 = null;




let drumMuted = false; //false = sound is playing
let bassMuted = false;
let melody1Muted = true; //true = sound is muted
let melody2Muted = true;
let melody3Muted = true;
let melody4Muted = true;
let melody5Muted = true;

//syncronizing the tracks
function stopAll() { //stops all tracks
    if (drum) {
        drum.kill();
    }
    if (bass) {
        bass.kill();
    }
    if (melody1) {
        melody1.kill();
    }
    if (melody2) {
        melody2.kill();
    }
     if (melody3) {
        melody3.kill();
    }
     if (melody4) {
        melody4.kill();
    }
     if (melody5) {
        melody5.kill();
    }
}
function startAll() { //starts all active sounds
    if (drumMuted === false) { //if drums muted is false, play drums
  drum = player.play(drumFiles[currentDrum]);
}
if (bassMuted === false) {
  bass = player.play(bassFiles[currentBass]);
}
if (melody1Muted === false) {
  melody1 = player.play(melody1File);
}
if (melody2Muted === false) {
  melody2 = player.play(melody2File);
}
if (melody3Muted === false) {
  melody3 = player.play(melody3File);
}
if (melody4Muted === false) {
  melody4 = player.play(melody4File);
}
if (melody5Muted === false) {
  melody5 = player.play(melody5File);
}
}

function resync() { //syncs up all tracks
    stopAll();
    startAll();
}

//Setting up breadboard
board.on ("ready", function () { //waits for arduino to connect before running code

    var drumButton = new johnny5.Button ({ //connecting buttons
        pin: 2,
        isPullup: true,
    });
    var bassButton = new johnny5.Button ({ //connecting buttons
        pin: 3,
        isPullup: true,
    });
    var melody1Button = new johnny5.Button ({ //connecting buttons
        pin: 4,
        isPullup: true,
    });
    var melody2Button = new johnny5.Button ({ //connecting buttons
        pin: 5,
        isPullup: true,
    });
    var melody3Button = new johnny5.Button ({ //connecting buttons
        pin: 6,
        isPullup: true,
    });
    var melody4Button = new johnny5.Button ({ //connecting buttons
        pin: 7,
        isPullup: true,
    });
    var melody5Button = new johnny5.Button ({ //connecting buttons
        pin: 8,
        isPullup: true,
    });
        var sfx1Button = new johnny5.Button ({ //connecting buttons
        pin: 9,
        isPullup: true,
    });
        var sfx2Button = new johnny5.Button ({ //connecting buttons
        pin: 10,
        isPullup: true,
    });

    //Cycling drum tracks with button
    drumButton.on("press", function() { //when drum button is pressed
    currentDrum++; //move to next track
        if (currentDrum >= drumFiles.length) { //if track number equals number of tracks
        currentDrum = 0;} //go back to first track
        resync(); //resync tracks
    });

    //Cycling bass tracks with button
    bassButton.on("press", function() {
    currentBass++;
        if (currentBass >= bassFiles.length) {
        currentBass = 0;}
        resync();
    });

    //stackable melodies with buttons
    melody1Button.on("press", function() { //when melody1 button is pressed
        if (melody1Muted === false) { //if melody is playing
            melody1Muted = true } //mute
                else { //if melody is not playing
                    melody1Muted = false //unmute
                }
        if (melody1Muted === true) { //if melody is to be muted
            if (melody1) { //if melody sound is currently playing
                melody1.kill() //mute
            }
        }    
        else { //if melody was turned back on
            resync() //resync tracks
        }
    });

    melody2Button.on("press", function() {
    if (melody2Muted === false) {
        melody2Muted = true }
            else {
                melody2Muted = false
            }
    if (melody2Muted === true) {
        if (melody2) { 
            melody2.kill()
        }
    }    
    else {
        resync()
    }
    }); 

    melody3Button.on("press", function() {
    if (melody3Muted === false) {
        melody3Muted = true }
            else {
                melody3Muted = false
            }
    if (melody3Muted === true) {
        if (melody3) { 
            melody3.kill()
        }
    }    
    else {
        resync()
    }
    }); 

    melody4Button.on("press", function() {
    if (melody4Muted === false) {
        melody4Muted = true }
            else {
                melody4Muted = false
            }
    if (melody4Muted === true) {
        if (melody4) { 
            melody4.kill()
        }
    }    
    else {
        resync()
    }
    }); 

    melody5Button.on("press", function() {
    if (melody5Muted === false) {
        melody5Muted = true }
            else {
                melody5Muted = false
            }
    if (melody5Muted === true) {
        if (melody5) { 
            melody5.kill()
        }
    }    
    else {
        resync()
    }
    });
    sfx1Button.on("press", function() { //plays sound effect 1
        player.play(sfx1File);
    })
    sfx2Button.on("press", function() { //plays sound effect 2
        player.play(sfx2File);
    })
});
