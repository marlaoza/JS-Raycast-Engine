
export function createInventoryManager (element, dependencies) {

    const { consoleManager } = dependencies;

    element.innerHTML = `
        <div id="inventory" class="row">
        </div>
        <div id="documentViewer" class="column">
          <div class="documentViewerHeader row">
            <h4 id="documentTitle" class="inverse">titulo documento</h4>
            <span class="inverse backButton">voltar</span>
          </div>
          <div id="documentBody"></div>
        </div>
    `

    const inventory = element.querySelector("#inventory");
    const documentViewer = element.querySelector("#documentViewer");
    const documentTitle = element.querySelector("#documentTitle");
    const documentBody = element.querySelector("#documentBody");

    function exitViewer(){
        inventory.style.display = "flex";
        documentViewer.style.display = "none";
    }

    const backButton = element.querySelector('.backButton');
    backButton.onclick = () => exitViewer();

    var inventoryItens = [{
        id:0,
        name: "teste",
        description: "descrição\nirada",
        icon: "https://picsum.photos/100/100",
        
        isEquiped: false,
        slot: "none",
        isUsable: false,
        isStackable: true,
        stackSize: 10,

        inspectHTML: "<p>oi</p>",
        element: ""

    }];

    inventoryItens.forEach(item => {
        renderItem(item);
    });

    function renderItem(item){
        const newItem = document.createElement("div");
        newItem.classList.add("item");

        const itemImg = document.createElement("img");
        itemImg.src = item.icon;
        
        if(item.isEquiped){
            const equipFlag = document.createElement("span");
            equipFlag.classList.add("equipped");
            equipFlag.textContent = "e";
            newItem.appendChild(equipFlag);
        }
        if(item.stackSize > 0){
            const stackFlag = document.createElement("span");
            stackFlag.classList.add("stackSize");
            stackFlag.textContent = item.stackSize;
            newItem.appendChild(stackFlag);
        }

        const itemInfo = document.createElement("ul");
        itemInfo.classList.add("itemInfo");
        const title = document.createElement("li");
        title.classList.add("inverse");
        title.textContent = item.name;
        itemInfo.appendChild(title);

        const inspect = document.createElement("li");
        inspect.classList.add("inverse");
        inspect.classList.add("itemAction");
        inspect.textContent = "VISUALIZAR";
        inspect.onclick = function() {
            consoleManager.execute("VISUALIZAR " + item.name);
        }
        itemInfo.appendChild(inspect);

        if(item.isUsable){
            const use = document.createElement("li");
            use.classList.add("inverse");
            use.classList.add("itemAction");
            use.textContent = "USAR";
            use.onclick = function() {useItem(item, true)};
            itemInfo.appendChild(use);
        }

        if(item.slot != "none"){
            const equip = document.createElement("li");
            equip.classList.add("inverse");
            equip.classList.add("itemAction");
            equip.textContent = "EQUIPAR";
            equip.onclick = function() {equipItem(item, true);}
            itemInfo.appendChild(equip);
        }
        const drop = document.createElement("li");
        drop.classList.add("inverse");
        drop.classList.add("itemAction");
        drop.textContent = "LARGAR";
        drop.onclick = function() {
            consoleManager.execute("LARGAR " + item.name);
        }
        itemInfo.appendChild(drop);


        newItem.appendChild(itemImg);
        newItem.appendChild(itemInfo);

        item.element = newItem;

        inventory.appendChild(newItem);
    }

    function addItem(item, echo = false) {
        const stackItem = inventoryItens.find(x => x.name == item.name && x.isStackable == true)
        if(stackItem){
            stackItem.stackSize += 1;
            const stackFlag = item.element.querySelector(".stackSize");
            if(stackFlag) stackFlag.textContent = item.stackSize;

        }else{
            inventoryItens.push(item)
            renderItem(item);
        }
    }
    function dropItem(item){
        console.log(item.stackSize);
        if(item.stackSize <= 1 || item.isStackable == false){
            inventory.removeChild(item.element);
            inventoryItens = inventoryItens.filter(x => x.id != item.id);
        }else{
            item.stackSize -= 1;
            const stackFlag = item.element.querySelector(".stackSize");
            if(stackFlag) stackFlag.textContent = item.stackSize;
        }

    }
    function inspectItem(item){
        if(item.inspectHTML.length > 0){
            //changeInfoTab(1);
            inventory.style.display = "none";
            documentViewer.style.display = "block";
            documentTitle.textContent = item.name;
            documentBody.innerHTML = item.inspectHTML;
            consoleManager.log(item.description);
        }
    }
    
    function useItem(item){
        dropItem(item);
    }
    function equipItem(item){
        //item.isEquiped = true;
    }

    consoleManager.register('VISUALIZAR', (args) => {
        const item = inventoryItens.find(x => x.name.toLowerCase().trim().includes(args.join(" ").toLowerCase().trim()));
        if(item) {
            inspectItem(item);
        }else{
            throw new Error('ITEM NÃO ENCONTRADO');
        }
    });

    consoleManager.register('LARGAR', (args) => {
        const item = inventoryItens.find(x => x.name.toLowerCase().trim().includes(args.join(" ").toLowerCase().trim()));
        if(item) {
            dropItem(item);
        }else{
            throw new Error('ITEM NÃO ENCONTRADO');
        }
    });
    

    return {

    }
}