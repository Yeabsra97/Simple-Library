
const library = [];
const addBookBtn = document.getElementById("addBookBtn");
const newBook = document.getElementById("newBook")
const add = document.getElementById("add");
const cancel = document.getElementById("cancel");

addBookBtn.addEventListener("click", ()=>{
    newBook.style.display = "block";
})

function Book(title, author, numberOfPages){
    this.title = title;
    this.author = author;
    this.numberOfPages = numberOfPages;
}

add.addEventListener("click", ()=>{
    const bookTitle = document.getElementById("bookTitle").value;
    const author = document.getElementById("author").value;
    let number = document.getElementById("number").value;
    number = parseInt(number);

    const book = new Book(bookTitle, author, number);
    const id = crypto.randomUUID();
    book.id = id;
    addBook(book);
})

function addBook(book){
    display(book);
    library.push(book);
}
