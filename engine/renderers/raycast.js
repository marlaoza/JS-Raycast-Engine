const colors = ["#ff0077", "green", "blue", "red", "yellow"];

export const raycastMap = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,1,1,1,0,0,1,1,1,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

export function createRaycastEngine(canvas, dependencies = {}) {
    const CTX = canvas.getContext("2d");

    const WIDTH = canvas.width * 2;
    const HEIGHT = canvas.height * 2;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    const LINE_COLOR = colors[0];
    CTX.fillStyle = LINE_COLOR;

    const TILE_SIZE = 32;
    const PLAYER_SPEED = 2;
    const PLAYER_ROTATE_SPEED = 2 * (Math.PI / 180);
    const RAY_AMOUNT = 300;
    const ANGLE = 60;
    const MIDDLEANGLE = 30;
    const increments = ANGLE / RAY_AMOUNT;
    const SCALE = WIDTH / RAY_AMOUNT;

    let map = raycastMap;
    let posX = 85;
    let posY = 85;
    let angle = 0;
    let movingDirection = 0;
    let rotatingDirection = 0;

    let tiles = new Image();
    let tilesReady = false;
    tiles.onload = () => { tilesReady = true; };
    tiles.onerror = () => console.error("raycast: walls.png failed to load");
    tiles.src = "game/assets/images/walls.png";

    const hand = new Image();
    hand.src = "game/assets/images/hand.png";

    function distanceBetween(p1, p2) {
        return Math.hypot(p2.x - p1.x, p2.y - p1.y);
    }

    function inBounds(tx, ty) {
        return ty >= 0 && ty < map.length && tx >= 0 && tx < map[0].length;
    }

    function movePlayer() {
        const newX = posX + Math.cos(angle) * PLAYER_SPEED * movingDirection;
        const newY = posY + Math.sin(angle) * PLAYER_SPEED * movingDirection;
        const tileX = Math.floor(newX / TILE_SIZE);
        const tileY = Math.floor(newY / TILE_SIZE);

        if ((newX !== posX || newY !== posY) &&
            inBounds(tileX, tileY) &&
            map[tileY][tileX] !== 1) {
            posX = newX;
            posY = newY;
        }

        let newAngle = angle + rotatingDirection * PLAYER_ROTATE_SPEED;
        newAngle = newAngle % (2 * Math.PI);
        if (newAngle < 0) newAngle += 2 * Math.PI;
        angle = newAngle;
    }

    function castRays() {
        if (!tilesReady) return;

        for (let r = 0; r < RAY_AMOUNT; r++) {
            const rx = posX;
            const ry = posY;
            const rAngle = (
                (angle * (180 / Math.PI)) -
                (r - RAY_AMOUNT / 2) * increments
            ) * (Math.PI / 180);

            let interceptX = rx + 200 * Math.cos(rAngle);
            let interceptY = ry + 200 * Math.sin(rAngle);
            let destTileX = 0;
            let destTileY = 0;
            let foundWall = false;

            for (let i = 0; i < 200; i++) {
                destTileX = Math.floor((rx + i * Math.cos(rAngle)) / TILE_SIZE);
                destTileY = Math.floor((ry + i * Math.sin(rAngle)) / TILE_SIZE);

                if (!inBounds(destTileX, destTileY)) continue;

                if (map[destTileY][destTileX] === 1) {
                    interceptX = rx + i * Math.cos(rAngle);
                    interceptY = ry + i * Math.sin(rAngle);
                    foundWall = true;
                    break;
                }
            }

            if (!foundWall) continue;

            const isVertical =
                interceptY % TILE_SIZE < 1 ||
                (interceptY + 1) % TILE_SIZE < 1;
            const pixelX = interceptX - destTileX * TILE_SIZE;
            const pixelY = interceptY - destTileY * TILE_SIZE;
            const pixel = isVertical ? pixelX : pixelY;

            let distance = 2 * Math.round(
                distanceBetween(
                    { x: interceptX, y: interceptY },
                    { x: posX, y: posY }
                )
            );
            if (distance < 1) distance = 1;

            const wallHeight = 800;
            const dPc = (WIDTH / 2) / Math.tan(MIDDLEANGLE);
            const height = (wallHeight / distance) * dPc;

            CTX.fillStyle = LINE_COLOR;
            CTX.globalAlpha = Math.max(0, Math.min(1, (400 - distance) / 400));
            CTX.imageSmoothingEnabled = false;

            CTX.drawImage(
                tiles,
                pixel, 0, 1, 64,
                r * SCALE,
                HEIGHT / 2 - height - 140,
                SCALE,
                height
            );
        }

        CTX.globalAlpha = 1;
    }

    function drawHands() {
        CTX.globalAlpha = 1;
        if (!hand.complete || hand.naturalWidth === 0) return;

        CTX.drawImage(hand, canvas.width - 161, canvas.height - 120, 165, 138);
        CTX.drawImage(hand, canvas.width - 160, canvas.height - 120, 165, 138);
        CTX.drawImage(hand, canvas.width - 159, canvas.height - 120, 165, 138);
    }

    function onKeyDown(event) {
        switch (event.key.toLowerCase()) {
            case "w": movingDirection = 1; break;
            case "a": rotatingDirection = 1; break;
            case "s": movingDirection = -1; break;
            case "d": rotatingDirection = -1; break;
        }
    }

    function onKeyUp(event) {
        switch (event.key.toLowerCase()) {
            case "w":
            case "s": movingDirection = 0; break;
            case "d":
            case "a": rotatingDirection = 0; break;
        }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);

    // Raycast-specific map loader — accepts its own 2D grid format.
    // The shape is intentionally NOT the sector format; you pass raycastMap.
    function loadMapData(newMap) {
        if (Array.isArray(newMap) && newMap.length && Array.isArray(newMap[0])) {
            map = newMap;
        }
    }

    function update(deltaTime) {
        movePlayer();
    }

    function render(interpolate) {
        CTX.clearRect(0, 0, WIDTH, HEIGHT);
        castRays();
        drawHands();
    }

    function destroy() {
        document.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("keyup", onKeyUp);
    }

    return { loadMapData, update, render, destroy };
}