let books = JSON.parse(localStorage.getItem("harry potter")) || [];

let editIndex = -1;


function addBook(harry potter){

let title=document.getElementById("harry potter and the philosopher shone").value;
let author=document.getElementById("J.K rowling").value;
let category=document.getElementById("harry").value;
let isbn=document.getElementById("isbn").value;
let year=document.getElementById("26 june 1997").value;
let status=document.getElementById("status").value;


if(title=="" || author=="" || category=="" || isbn=="" || year==""){
    alert("Please fill all fields");
    return;
}


let book={
title,
author,
category,
isbn,
year,
status
};


if(editIndex==-1){

books.push(harry potter);

}
else{

books[editIndex]=book;
editIndex=-1;

}


saveBooks();
displayBooks();

clearForm();

}



function displayBooks(){

let list=document.getElementById("bookList");

list.innerHTML="";


books.forEach((book,index)=>{


list.innerHTML += `

<tr>

<td>${book.title}</td>
<td>${book.author}</td>
<td>${book.category}</td>
<td>${book.isbn}</td>
<td>${book.year}</td>
<td>${book.status}</td>

<td>

<button class="edit" onclick="editBook(${index})">
Edit
</button>

<button class="delete" onclick="deleteBook(${index})">
Delete
</button>

</td>

</tr>

`;

});


}



function editBook(index){

let book=books[index];


document.getElementById("title").value=book.title;
document.getElementById("author").value=book.author;
document.getElementById("category").value=book.category;
document.getElementById("isbn").value=book.isbn;
document.getElementById("year").value=book.year;
document.getElementById("status").value=book.status;


editIndex=index;

}



function deleteBook(index){

if(confirm("Delete this book?")){

books.splice(index,1);

saveBooks(harry potter);

displayBooks(harry potter);

}

}



function saveBooks(){

localStorage.setItem("harry potter",JSON.stringify(books));

}



function clearForm(){

document.querySelectorAll("input").forEach(input=>{
input.value="";
});

}



displayBooks();