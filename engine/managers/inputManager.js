export function createInputManager(target = window){
    const keys = new Map();

    const axis = {
        horizontal: 0,
        vertical: 0,
    }

    const mousePos = {
        x: 0, y:0
    }

    target.addEventListener("keydown", e => {
        keys.set(e.code, true);
        if (e.code == "KeyW") axis.vertical = 1;
        if (e.code == "KeyS") axis.vertical = -1;
        if (e.code == "KeyD") axis.horizontal = 1;
        if (e.code == "KeyA") axis.horizontal = -1;
    });

    target.addEventListener("keyup", e => {
        keys.set(e.code, false);
        if (e.code == "KeyW" && axis.vertical == 1)     axis.vertical   = keys.get("KeyS") ? -1 : 0;
        if (e.code == "KeyS" && axis.vertical == -1)    axis.vertical   = keys.get("KeyW") ? 1 : 0;
        if (e.code == "KeyD" && axis.horizontal == 1)   axis.horizontal = keys.get("KeyA") ? -1 : 0;
        if (e.code == "KeyA" && axis.horizontal == -1)  axis.horizontal = keys.get("KeyD") ? 1 : 0;
    });

    target.addEventListener("mousemove", e => {
        mousePos.x = e.clientX;
        mousePos.y = e.clientY;
    });


    return {
        keys,
        axis,
        mousePos,
    };
}