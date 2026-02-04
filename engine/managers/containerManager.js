export function createContainerManager () {
    const containers = new Map();

    function assign(containerId, pages, options = {showTab: true}){
        const element = document.getElementById(containerId);
        if(!containerId) return;

        const container = {
            element: element,
            pages: new Map(),
            currentPage: null,
            tabBar: null,
        }

        if (pages?.length > 1){
            let tabBar;
            if(options.showTab){
                tabBar = document.createElement("div");
                tabBar.classList.add('tabs');
            }
            
            pages.forEach(page => {
                let tab;
                if(options.showTab){
                    tab = document.createElement("span");
                    tab.classList.add("tab");
                    tab.textContent = page.label;
                    tab.onclick = () => setPage(containerId, page.id);
                    tabBar.appendChild(tab);
                }

                var pageElement = page.element
                if(!pageElement) {
                    pageElement = document.createElement("div");
                    pageElement.id = page.id;
                }

                element.appendChild(pageElement);

                
                container.pages.set(page.id, {
                    element: pageElement, tab: tab
                });
            });
            if(options.showTab){
                element.prepend(tabBar);
                container.tabBar = tabBar;
            }
        }

        containers.set(containerId, container);
        if(pages?.length > 0){
            setPage(containerId, pages[0].id);
        }
    }

    function setPage(containerId, pageId){
        console.log(containers);
        const container = containers.get(containerId);
        if (!container) return;

        const page = container.pages.get(pageId);
        if (!page) return;

        container.pages.forEach((p, id) => {
            p.element.style.display = 'none';
            if (p.tab) p.tab.classList.remove('selected');
        });

        page.element.style.display = 'block';
        if (page.tab) page.tab.classList.add('selected');

        container.currentPage = pageId;
    }

    function getContainerElement(containerId){
        return containers.get(containerId)?.element;
    }

    function getPageElement(containerId, pageId){
        return containers.get(containerId)?.pages.get(pageId)?.element;
    }

    return {
        assign, setPage, getContainerElement,getPageElement
    }
} 