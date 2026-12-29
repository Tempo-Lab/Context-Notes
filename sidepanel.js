// зміна для збереження посилання 
let currentUrl = "";

const noteUrl = document.querySelector("#note-url");
const saveBtn = document.querySelector("#save-btn");
const noteInput = document.querySelector("#text-note");
const saveNote = document.querySelector("#save-note");
const noteList = document.querySelector("#notes-list");
const clearBtn = document.querySelector("#clear-btn");
// знаходить вкладку за фільтром, потім бере активну вкладку в вікні, яке зараз відкрито. (tabs) бере саму персу силку з масива та виводить посилання  
chrome.tabs.query( { active: true, currentWindow: true } , (tabs) => {currentUrl = tabs[0].url; noteUrl.textContent = currentUrl; });
// показування list користувачеві
function renderNotes(notes) {
    noteList.textContent = "";
            notes.forEach((note, index) => { 
        const li = document.createElement("li");
        li.textContent = note.text + " - " + note.url + " ";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
            deleteBtn.addEventListener ("click", () => {
        notes.splice(index, 1);
        chrome.storage.local.set({ notes: notes }, () => {
        saveNote.textContent = "Збережено нотаток: " + notes.length;
        renderNotes(notes);
        });
    });
        li.appendChild(deleteBtn);
        noteList.appendChild(li);
    });
}

chrome.storage.local.get(["notes"]) , (result) => {
    const notes = result.notes || [];
    renderNotes(notes);
}
// кнопка зберегти
saveBtn.addEventListener ("click", () => {
    const newNote = { 
    text: noteInput.value, 
    url: currentUrl 
    };
    chrome.storage.local.get(["notes"] , (result) => {
    const notes = result.notes || [];
    notes.push(newNote);
    chrome.storage.local.set({ notes: notes }, () => {
        noteInput.value = "";
        saveNote.textContent = "Збережено нотаток: " + notes.length
        renderNotes(notes);
    })
})
});
//кнопка очищення
clearBtn.addEventListener ("click", () => {
    chrome.storage.local.clear(() => {
    noteList.textContent = "";
    saveNote.textContent = "Збережено нотаток: 0";
    })
});

deleteBtn.addEventListener ("click", () => {
    notes.splice(index, 1);
    chrome.storage.local.set({ notes: notes }, () => {
    saveNote.textContent = "Збережено нотаток: " + notes.length;
    })
});


