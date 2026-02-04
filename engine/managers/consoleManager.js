export function createConsoleManager(element) {
    const commands = new Map();

    const messageLog = document.createElement("ul");
    messageLog.id = "messageLog";
    
    const consoleInput = document.createElement("input");
    consoleInput.id = "consoleInput";

    element.appendChild(messageLog);
    element.appendChild(consoleInput);
 
    function register(name, handler) {
      commands.set(name.toUpperCase(), handler);
    };

    function execute(command) {
        log(command);
        const parts = command.split(' ');
        const name = parts[0].toUpperCase();
        const args = parts.slice(1);

        const handler = commands.get(name);
        if (handler) {
            try{
                handler(args);
            }
            catch(error){
                log(error.message);
                console.log(error);
            }
        } else {
            log(`Comando não reconhecido`);
        }
        pastCommands.push(command);
    }

    var pastCommands = [];
    var curPastCommand = 0;

    consoleInput.addEventListener("keyup", (event)=>{
        if(event.key == "Enter"){
            if(consoleInput.value.length > 0){
                execute(consoleInput.value);
                consoleInput.value = "";
                curPastCommand = 0;
            }
        }
    })
    consoleInput.addEventListener("keydown", (event) => {
        if(event.key == "ArrowUp"){
            consoleInput.value = pastCommands[(pastCommands.length - curPastCommand) - 1];
            curPastCommand = (curPastCommand + 1) % pastCommands.length;
        }
        if(event.key == "ArrowDown"){
            curPastCommand =  curPastCommand - 1;
            if(curPastCommand < 0){
                curPastCommand = pastCommands.length - 1;
            }
            consoleInput.value = pastCommands[(pastCommands.length - curPastCommand) - 1];
        }
    })

    function log(message){
        const newLog = document.createElement("pre");
        newLog.textContent = "["+new Date().toLocaleTimeString()+"] "+ message.toUpperCase();
        messageLog.appendChild(newLog);
        messageLog.scrollTop = messageLog.scrollHeight;
    }

    return {
        log, 
        execute, 
        register
    }
}