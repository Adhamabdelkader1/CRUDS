var pNameIn = document.getElementById("productName");
var pPriceIn = document.getElementById("productPrice");
var pCategoryIn = document.getElementById("productCategory");
var pDescriptionIn = document.getElementById("productDescription");
var pImage = document.getElementById("productImage");

var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");

var dataElement = document.getElementById("data");
var toastBodyElm = document.getElementById("toastBody");
var toastElement = document.getElementById("toast");
var bootstrapToast = new bootstrap.Toast(toastElement, { delay: 3000 });
var products = [];
if(localStorage.getItem("products") != null){
    products = JSON.parse(localStorage.getItem("products"));
}else{
    products = [];

}

displayProducts();


function addProduct(){
    // console.log("./images/" + pImage.files[0].name);
    if(pNameIn.value == "" || pPriceIn.value == "" || pCategoryIn.value == "" || pDescriptionIn.value == ""){
        showToast("Please Fill All Fields");
        return;
    }

    var imagePath = pImage.files[0]?.name || "default.png";
    
    // var imagePath = "";
    // if(pImage.files.length == 0){
    //     imagePath = "default.png";
    // }else{
    //     imagePath = pImage.files[0].name
    // }
    var product = {
        name: pNameIn.value,
        price: pPriceIn.value,
        category: pCategoryIn.value,
        description: pDescriptionIn.value,
        image: "./images/" + imagePath
    };
    products.push(product);
    displayProducts();
    clearForm()
    localStorage.setItem("products", JSON.stringify(products));
    showToast("Product Added Successfully");
};

function showToast(message){
    toastBodyElm.innerHTML = message;
    bootstrapToast.show();
}

function clearForm(){
    pNameIn.value = "";
    pPriceIn.value = "";
    pCategoryIn.value = "";
    pDescriptionIn.value = "";
}

function displayProducts(list){
    if(!list){
        list = products;
    }
    if(list.length == 0){
        dataElement.innerHTML = `<h2 class="text-center text-danger">No Products Found</h2>`;
        return;
    } 
        var container = `<div id="row" class="row m-2">`;
        for(var i = 0; i < list.length; i++){
            container += `
            <div class="col-md-3 mb-3">
            <div class="card shadow position-relative">
            <div class="actions d-flex position-absolute end-0 top-0 m-2">
                <button class="btn p-0" onclick="setUpFormToUpdateProduct(${i})">
                <span class="fa-stack text-white">
                    <i class="fa-solid fa-circle fa-stack-2x"></i>
                    <i class="fa-solid text-primary fa-pen fa-stack-1x fa-inverse"></i>
                </span>
                </button>
                <button class="btn p-0" onclick="deleteProduct(${i})">
                <span class="fa-stack text-white">
                    <i class="fa-solid fa-circle fa-stack-2x"></i>
                    <i class="fa-solid text-danger fa-trash fa-stack-1x fa-inverse"></i>
                </span>
                </button>
            </div>
            <img src="${list[i].image}" class="card-img-top" alt="Product Image">
            <div class="card-body">
                <h5 class="card-title">${list[i].name}</h5>
                <p class="card-text">${list[i].description}</p>
                <p class="card-text"><strong>Price:</strong> $${list[i].price}</p>
                <p class="card-text"><strong>Category:</strong> ${list[i].category}</p>
            </div>
            </div>
        </div>
        `
    }
    dataElement.innerHTML = container +`</div>`;

}
function deleteProduct(index){
    console.log("Delete Product", index);
    products.splice(index, 1);
    displayProducts();
    localStorage.setItem("products", JSON.stringify(products));
}

var currentIndex = -1;
function setUpFormToUpdateProduct(index){
    // بيجهز الفورم عشان يقدر يعدل المنتج
    currentIndex = index;
    toggelActionBtn("update");
    pNameIn.value = products[index].name;
    pPriceIn.value = products[index].price;
    pCategoryIn.value = products[index].category;
    pDescriptionIn.value = products[index].description;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    }); ///---->بيطلع للاعلي عشان يقدر يشوف الفورم
}

function updateProduct(){
    
    if(pNameIn.value == "" || pPriceIn.value == "" || pCategoryIn.value == "" || pDescriptionIn.value == ""){
        showToast("Please Fill All Fields");
        return;
    }
    products[currentIndex].name = pNameIn.value;
    products[currentIndex].price = pPriceIn.value;
    products[currentIndex].category = pCategoryIn.value;
    products[currentIndex].description = pDescriptionIn.value;
    displayProducts();
    localStorage.setItem("products", JSON.stringify(products));
    toggelActionBtn("add");
    clearForm();
    displayToast("Product Updated Successfully");
}
var formMode="add";
function toggelActionBtn(force){
    if(updateBtn.classList.contains("d-none") || force == "update"){
        updateBtn.classList.remove("d-none");
        addBtn.classList.add("d-none");
        formMode="update";
        return;
       
    }
    addBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
    formMode="add";
}

function searchProduct(term){
    
    if(term == ""){
        displayProducts();
        return;
    }
    var result = [];
    for (var i = 0; i < products.length; i++){
        if(products[i].name.toLowerCase().trim().includes(term.toLowerCase().trim())){
            result.push(products[i]);
        }
    }
    displayProducts(result);
}


