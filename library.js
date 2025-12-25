
const library = [];
const addBookBtn = document.getElementById("addBookBtn");
const newBook = document.getElementById("newBook")
const add = document.getElementById("add");
const cancel = document.getElementById("cancel");

addBookBtn.addEventListener("click", ()=>{
    newBook.style.display = "block";
})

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
            <button class="deleteBtn" > Detele </button>
            <button class = "read" ></button>`   

            const deleteBtn = div.querySelector(".deleteBtn");
            deleteBtn.addEventListener("click", () => {
                deleteBook(div, book)
            } );

            const read = div.querySelector(".read");
            read.textContent = book.readStatus? "Read" : "Unread";

            read.addEventListener("click", ()=>{
                book.readStatus = !book.readStatus;          
                read.textContent = book.readStatus ? "Read" : "Unread"; 
            })

    div.className = "bookCard";
    libraryBooks.append(div);
}

function deleteBook(div, book){
        const id = book.id;
        const index = library.findIndex(book => book.id === id);
        library.splice(index, 1);
        div.remove();
}

cancel.addEventListener("click", ()=>{
    newBook.style.display = "none";
})
