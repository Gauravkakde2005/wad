const products = [
    {name:"Wireless Headphone", price:7009,desc:"Wireless Headphone Black colour",img:"images/headphone.jpg"},

    {name:"Smart watch", price:4999,desc:"smart watch Black colour",img:"images/headphone.jpg"},

    {name:"Gaming Mouse", price:2499,desc:"Wireless Gaming Mouse",img:"images/headphone.jpg"},

    {name:"Laptop Stand", price:399,desc:"Stand for Laptop",img:"images/headphone.jpg"},
];


const rowsPerPage = 3;
let currentPage = 1;

function displayProducts(){
    const tableBody = document.getElementById("tableBody");

    tableBody.innerHTML = "";

    let start = (currentPage - 1) * rowsPerPage;

    let end = start+rowsPerPage;

    let paginatedItems = products.slice(start,end);

    paginatedItems.forEach(p =>{
        let row = `
            <tr>
                <td><img src="${p.img}"></td>
                <td>${p.name}</td>
                <td>${p.price}</td>
                <td>${p.desc}</td>
            </tr>
        `;

        tableBody.innerHTML += row;
    })
}


function setupPagination(){
   const pageCount = Math.ceil(products.length / rowsPerPage);
   
   const paginationDiv = document.getElementById("pagination");

   paginationDiv.innerHTML = "";

   for(let i = 1; i <= pageCount;i++){
        let btn = document.createElement("button");

        btn.innerText = i;

        btn.onclick = function(){
            currentPage = i;
            displayProducts();
        }

        paginationDiv.appendChild(btn);
   }
}

displayProducts();
setupPagination();