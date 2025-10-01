let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const titleEl = document.getElementById("title-el")
const deleteBtn = document.getElementById("delete-btn")
const leadsFromLocalStorage = JSON.parse( localStorage.getItem("myLeads") )
const tabBtn = document.getElementById("tab-btn")

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

tabBtn.addEventListener("click", function(){    
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads) )
        render(myLeads)
    })
})

function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        let lead = leads[i]

        if (typeof lead === "string") {
            lead = { url: lead, title: lead }
        }

        listItems += `
            <li style="margin-bottom: 10px;">
                <a target='_blank' href='${lead.url}'>
                    ${lead.title || lead.url}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems
}

deleteBtn.addEventListener("click", function() {
    localStorage.clear()
    myLeads = []
    render(myLeads)
})

inputBtn.addEventListener("click", function() {
    let url = inputEl.value.trim()
    let title = titleEl.value.trim()

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url
    }

    myLeads.push({ url: url, title: title }) 
    inputEl.value = ""
    titleEl.value = "" 
    localStorage.setItem("myLeads", JSON.stringify(myLeads))  
    render(myLeads)
})
