import { sleep } from "../utils/utils.js";

export function createDialogManager(element, dependencies){
    var curDialog = []
    var curOptions = []
    const { consoleManager } = dependencies;

    const frame = document.createElement("div");
    frame.classList.add("col");
    frame.id = "frameLog";

    const dialogOptions = document.createElement("div");
    dialogOptions.id = "dialogOptions";

    frame.appendChild(dialogOptions);
    element.appendChild(frame);
            

    async function advanceDialog(step){
        for (const text of curDialog[step].texts) {
            typeDialogLine(text.line,text.actor);
            await sleep(200);
        }
        setDialogOptions(curDialog[step].responses)
    }

    async function setDialog(dialog){
        curDialog = dialog;
        await advanceDialog(0);
    }

    function setDialogOptions (options) {
        options.forEach(option => {
            const newOption = document.createElement("p");
            newOption.textContent = " > " + option.title;
            newOption.onclick = function() {
                consoleManager.execute("FALAR " + option.title);
            }
            dialogOptions.appendChild(newOption);
        });
        frame.scrollTop = frame.scrollHeight;
        curOptions = options;
    }

    async function selectOption (option) {
        await typeDialogLine(option.text, "self", 0);
        dialogOptions.textContent = "";
        curOptions = [];
        if(option.goTo != -1){
            await advanceDialog(option.goTo);
        }
        
    }

    function createDialogLine(actor) {
        const newLine = document.createElement("div");
        newLine.classList.add("row", "dialog");
        if(actor == "self")newLine.classList.add("response");

        const face = document.createElement("span");
        face.textContent = actor[0];
        face.classList.add("face", "male");
        
        const text = document.createElement("p");

        newLine.appendChild(face);
        newLine.appendChild(text);

        frame.appendChild(newLine);
        frame.scrollTop = frame.scrollHeight;
        
        return text;
    }

    async function typeDialogLine(line, actor, speed = 60){
        const textNode = createDialogLine(actor);
        if(speed == 0){
            textNode.textContent = line;
        }else{
            textNode.textContent = "";
            for (const char of line) {
                textNode.textContent += char;
                await sleep(speed);
            }
        }
    }

    consoleManager.register('FALAR', (args) => {
        const option = curOptions.find(x => x.title.toLowerCase().includes(args.join(" ").toLowerCase()));
        if(option) {
            selectOption(option);
        }else{
            throw new Error('OPÇÃO INVÁLIDA');
        }
    });

    return {
        setDialog,
    };
}