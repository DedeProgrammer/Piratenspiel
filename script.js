let frame = 0;
let state = 'IDLE';
let left = 130;


function moveCharacter() {
    pirate.src = `img/2/2_entity_000_${state}_00${frame}.png`;
    frame++;
    
    if (frame == 7) {
        frame = 0;
    }
}

function updateState(newState) {
    if(state == newState) return;

    frame = 0;
    state = newState;
}

function updateBg() {
    // - vor einer Variabel kehrt den Wert um z.B. aus 100 wird -100.
    currentBg.style.objectPosition = `${-left}px`;
}

setInterval(moveCharacter, 170);
setInterval(updateBg, 1000 / 50);


document.onkeydown = checkKey;

function checkKey(e) {

    e = e || window.event;

    if (e.keyCode == '37') {
       // left arrow
        left -= 3;
        updateState('WALK');
    }
    
    if (e.keyCode == '39') {
        // right arrow
        left += 3;
        updateState('WALK');
    }
}