console.log("This is a popup!")

let tab_id;
function init() {
    document.getElementById("btn_alert").addEventListener("click", () => {
        alert("click")
    })

    document.getElementById("btn_window").addEventListener("click", async () => {
        chrome.windows.update(chrome.windows.WINDOW_ID_CURRENT, { width: screen.width*0.2, height: screen.height })
    })

    document.getElementById("btn_popup").addEventListener("click", () => {
        chrome.windows.create({
            url: "https://naver.com",
            type: 'popup',
            left: 0,
            focused: true
        }, (newWindow) => {
            tab_id = newWindow.tabs[0].id;
        });
    })

    document.getElementById("btn_url").addEventListener("click", () => {
        chrome.tabs.update(tab_id, {url: "https://google.com"})
    })

    document.getElementById("btn_text").addEventListener("click", () => {
        window.document.getElementById("div_info").innerHTML = "Text updated..."
    })

    document.getElementById("btn_background").addEventListener("click", async () => {
        let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        console.log(tab.id);
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
                document.body.style.backgroundColor = 'orange';
            }
          });
    })
}


document.addEventListener('DOMContentLoaded', init)

