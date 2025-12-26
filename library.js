const library = [];
const newBook = document.getElementById("newBook")
const add = document.getElementById("add");
const cancel = document.getElementById("cancel");

function Book(title, author, numberOfPages, readStatus){
    this.title = title;
    this.author = author;
    this.numberOfPages = numberOfPages;
    this.readStatus = readStatus;
}

add.addEventListener("click", ()=>{
    const bookTitle = document.getElementById("bookTitle").value;
    const author = document.getElementById("author").value;
    let number = document.getElementById("number").value;
    number = parseInt(number);
    const isRead = document.getElementById("isRead").checked;

    const book = new Book(bookTitle, author, number, isRead);
    const id = crypto.randomUUID();
    book.id = id;
    addBook(book);

    document.getElementById("bookTitle").value = "";
    document.getElementById("author").value = "";
    document.getElementById("number").value = "";
    document.getElementById("isRead").checked = false;

})

function addBook(book){
    library.push(book);
    display(book);
}

const libraryBooks = document.querySelector(".libraryBooks");

function display(book){
    let div = document.createElement("div");
    div.innerHTML = ` <h3> ${book.title} </h3>
            <p> Author: ${book.author}</p>
            <p> Pages: ${book.numberOfPages} </p>
            <div class = "buttonContainer"> 
                <button type="button" class = "read" ></button>
                <button type="button" class="deleteBtn" > Remove </button>
             </div>`   

            const deleteBtn = div.querySelector(".deleteBtn");
            deleteBtn.addEventListener("click", () => {deleteBook(div, book)} );

            const read = div.querySelector(".read");
            read.textContent = book.readStatus? "Read" : "Unread";
            read.addEventListener("click", () => {readBook(book, read)} );

    div.className = "bookCard";
    libraryBooks.append(div);
}

function deleteBook(div, book){
        const id = book.id;
        const index = library.findIndex(book => book.id === id);
        library.splice(index, 1);
        div.remove();
}

function readBook(book, read){
    book.readStatus = !book.readStatus;          
    read.textContent = book.readStatus ? "Read" : "Unread"; 
}

