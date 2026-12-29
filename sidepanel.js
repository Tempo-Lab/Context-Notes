// зміна для збереження посилання 
let currentUrl = "";
// Знаходимо елементи інтерфейсу зі сторінки (sidepanel.html)
const noteUrl = document.querySelector("#note-url");
const saveBtn = document.querySelector("#save-btn");
const noteInput = document.querySelector("#text-note");
const saveNote = document.querySelector("#save-note");
const noteList = document.querySelector("#notes-list");
const clearBtn = document.querySelector("#clear-btn");
// Знаходить активну вкладку в поточному вікні, бере першу вкладку з масиву (tabs[0]) і виводить її URL  
chrome.tabs.query( { active: true, currentWindow: true } , (tabs) => {currentUrl = tabs[0].url; noteUrl.textContent = currentUrl; });
// показування list користувачеві
function renderNotes(notes) {
    // Очищаємо список перед перемальовуванням, щоб нотатки не дублювалися
    noteList.textContent = "";
            notes.forEach((note, index) => { 
        const li = document.createElement("li");
        // TODO (Дарина): розбити цей рядок на окремий текст нотатки та клікабельне/скорочене посилання <a>
        li.textContent = note.text + " - " + note.url;
        // Створюємо окрему кнопку видалення для цієї нотатки
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        // Видаляємо 1 нотатку за її номером (index), оновлюємо пам'ять і список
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
// При відкритті панелі дістаємо збережені нотатки з пам'яті браузера та показуємо їх
chrome.storage.local.get(["notes"]) , (result) => {
    const notes = result.notes || [];
    renderNotes(notes);
}
// Обробка натискання на кнопку «Зберегти»: створюємо нову нотатку і додаємо в масив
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


