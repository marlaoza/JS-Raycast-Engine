import { STEP } from "./engine/utils/constants.js";
import { createInputManager } from "./engine/managers/inputManager.js";
import { createDialogManager } from "./engine/managers/dialogManager.js";
import { createConsoleManager } from "./engine/managers/consoleManager.js";
import { createSectorRenderer } from "./engine/renderers/sectors.js";
import { createContainerManager } from "./engine/managers/containerManager.js";
import { createInventoryManager } from "./engine/managers/inventoryManager.js";
import { createRaycastEngine, raycastMap } from "./engine/renderers/raycast.js";

const containerManager = createContainerManager();
const consoleManager = createConsoleManager(
    document.getElementById("console")
);
containerManager.assign("info", 
    [
        {
            id: 'corpo',
            label: 'CORPO'
        },
        {
            id: 'mente',
            label: 'MENTE'
        },
        {
            id: 'espirito',
            label: 'ESPÍRITO'
        },
    ]
)
const inventoryManager = createInventoryManager(
    containerManager.getPageElement("info", "mente"), 
    {consoleManager}
)
const canvas = document.createElement("canvas");
canvas.id = "canvas";
containerManager.assign("screen", 
    [
        {
            id: 'renderer',
            label: 'renderer',
            element: canvas
        },
        {
            id: 'media',
            label: 'media'
        },
    ],{
        showTab: false
    }
)

const RENDERER_TYPE = "sector";

const renderer = RENDERER_TYPE === "raycast"
    ? createRaycastEngine(canvas)
    : createSectorRenderer(canvas);

const inputManager = createInputManager();

const sampleDialog = [
{
    texts: [{actor: "r",line: "olá, me responda"}],
    responses: [{
        title: "Resposta Teste",
        text: "É... essa é a resposta de teste. Ela vai me levar pra parte 1 do dialogo.",
        cost: {
            type: "",
            amount: 0,
            property: "" 
        },
        trigger: null,
        goTo: 1
    },
    {
        title: "Resposta Teste 2",
        text: "Já essa vai me levar pra parte 2 do dialogo.",
        cost: {
            type: "",
            amount: 0,
            property: "" 
        },
        trigger: null,
        goTo: 2
    },
    {
        title: "Encerrar",
        text: "Aqui eu encerro.",
        cost: {
            type: "",
            amount: 0,
            property: "" 
        },
        trigger: null,
        goTo: -1
    }]
},
{
    texts: [{actor: "r",line: "Sou a parte um"}],
    responses: [{
        title: "Resposta Voltar",
        text: "Com isso, eu volto pro 0",
        cost: {
            type: "",
            amount: 0,
            property: "" 
        },
        trigger: null,
        goTo: 0
    }]
},
{
    texts: [{actor: "r",line: "Sou a parte dois"}],
    responses: [{
        title: "Resposta Voltar",
        text: "Com isso, eu volto pro 0",
        cost: {
            type: "",
            amount: 0,
            property: "" 
        },
        trigger: null,
        goTo: 0
    }]
}
]
const dialogManager = createDialogManager(
    document.getElementById("frame"),
    {consoleManager:consoleManager}
);
dialogManager.setDialog(sampleDialog);

const sectorMap = [
    4,

    0,32, 1, 4,
    4,
    0 ,0 ,  32,0 , 0,1, 1, 0,
    32,0 ,  32,32, 0,1, 1, 90,
    32,32, 0 ,32, 0,1, 1, 0,
    0 ,32, 0 ,0 , 0,1, 1, 90,

    0,32, 1, 4,
    4,
    64,0 ,96,0 ,2,1, 1, 0,
    96,0 ,96,32,2,1, 1, 90,
    96,32,64,32,2,1, 1, 0,
    64,32,64,0 ,2,1, 1, 90,

    0,64, 1, 4,
    4,
    64,64,96,64,4,1, 2, 0,
    96,64,96,96,4,1, 2, 90,
    96,96,64,96,4,1, 2, 0,
    64,96,64,64,4,1, 2, 90,

    0,32, 1, 4,
    4,
    0 ,64,32,64,6,1, 1, 0,
    32,64,32,96,6,1, 1, 90,
    32,96,0 ,96,6,1, 1, 0,
    0 ,96,0 ,64,6,1, 1, 90,

    70,0,-10,0,0
]

if (RENDERER_TYPE === "raycast") {
    renderer.loadMapData(raycastMap);
} else {
    renderer.loadMapData(sectorMap);
}

function update(deltaTime){
    renderer.update(deltaTime);
}

function render(interpolate){
    renderer.render(interpolate);
}

let prevTime = performance.now();
let accTime = 0;
function gameTime(curTime){
    const delta = curTime - prevTime;
    prevTime = curTime;
    accTime += delta;

    while (accTime >= STEP) {
        update(STEP);      
        accTime -= STEP;
    }
    const interpolate = accTime / STEP;
    render(interpolate);
    requestAnimationFrame(gameTime);
    
}

requestAnimationFrame(gameTime);
