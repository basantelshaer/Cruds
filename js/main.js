let productNameInput = document.getElementById("productname");
let productPriceInput = document.getElementById("productPrice");
let productCategoryInput = document.getElementById("productCategory");
let productDescriptionInput = document.getElementById("productDescription");
let productImageInput = document.getElementById("productimage");
let productSearchInput = document.getElementById("productSearch");
let addBtn=document.getElementById("addBtn");
let saveBtn=document.getElementById("updateBtn");
let productList
let currentIndex
if(localStorage.getItem("products")===null){
       productList=[] 
}
else{
    productList=JSON.parse(localStorage.getItem("products"))
    displayProduct();
}
function addProduct(){
    if(validationName()&&validationPrice()&&validationCategory()&&validationDesc()){
        let product={
            name:productNameInput.value.trim(),
            price:productPriceInput.value,
            category:productCategoryInput.value.trim(),
            description:productDescriptionInput.value.trim(),
            image:productImageInput.files[0]?`images/${productImageInput.files[0]?.name}`:"images/4.jpg"
    }
productList.push(product);
localStorage.setItem("products",JSON.stringify(productList));
displayProduct();
clearForm();
console.log(productList);
}}
function clearForm(){
    productNameInput.value="";
    productPriceInput.value="";
    productCategoryInput.value="";
    productDescriptionInput.value="";
    productImageInput.value=""
}
function displayProduct(){
        let box=""
        for(let i=0;i<productList.length;i++)
        {
        box+=addCols(i);
        }
                       document.getElementById("my-row").innerHTML=box 
}
function deleteProduct(index){
        productList.splice(index,1);
        localStorage.setItem("products",JSON.stringify(productList));
        displayProduct();
}
function searchProduct(){
    let term=productSearchInput.value;
    let box=""
    for(let i=0;i<productList.length;i++)
        {
    if(productList[i].name.toLowerCase().includes(term.toLowerCase())){
        
        box+=addCols(i);
        }

    }
    document.getElementById("my-row").innerHTML=box 
}
function updateProduct(index){
currentIndex=index
productNameInput.value=productList[index].name
productPriceInput.value=productList[index].price
productCategoryInput.value=productList[index].category
productDescriptionInput.value=productList[index].description
addBtn.classList.add("d-none")
saveBtn.classList.remove("d-none")
}
function saveUpdate(){
    productList[currentIndex].name=productNameInput.value
    productList[currentIndex].price=productPriceInput.value
    productList[currentIndex].category=productCategoryInput.value
    productList[currentIndex].description=productDescriptionInput.value
    localStorage.setItem("products",JSON.stringify(productList));
    displayProduct();
    clearForm();
    addBtn.classList.remove("d-none")
    saveBtn.classList.add("d-none")
}
function validationName(){
    let regex = /^[A-Za-z0-9 ]{3,50}$/;
    let text=productNameInput.value
    let nameAlert=document.getElementById("nameAlert")
    if(regex.test(text)){
        productNameInput.classList.add("is-valid")
        productNameInput.classList.remove("is-invalid")
        nameAlert.classList.add("d-none")
        return true
    }
    else{
        productNameInput.classList.add("is-invalid")   
        productNameInput.classList.remove("is-valid") 
        nameAlert.classList.remove("d-none") 
        return false 
    }
}
function validationPrice(){
    let regex = /^[1-9][0-9]{0,5}$/;
    let text=productPriceInput.value
    let priceAlert=document.getElementById("priceAlert")
    if(regex.test(text)){
        productPriceInput.classList.add("is-valid")
        productPriceInput.classList.remove("is-invalid")
        priceAlert.classList.add("d-none")
        return true
    }
    else{
        productPriceInput.classList.add("is-invalid")   
        productPriceInput.classList.remove("is-valid") 
        priceAlert.classList.remove("d-none")  
        return false
    }
}
function validationCategory(){
    let regex = /^[A-Za-z\u0600-\u06FF ]{3,30}$/;
    let text=productCategoryInput.value
    let categoryAlert=document.getElementById("categoryAlert")
    if(regex.test(text)){
        productCategoryInput.classList.add("is-valid")
        productCategoryInput.classList.remove("is-invalid")
        categoryAlert.classList.add("d-none")
        return true
    }
    else{
        productCategoryInput.classList.add("is-invalid")   
        productCategoryInput.classList.remove("is-valid") 
        categoryAlert.classList.remove("d-none")  
        return false
    }
}
function validationDesc(){
    let regex = /^[A-Za-z\u0600-\u06FF0-9 ,.()\-]{10,200}$/;
    let text=productDescriptionInput.value
    let descAlert=document.getElementById("descAlert")
    if(regex.test(text)){
        productDescriptionInput.classList.add("is-valid")
        productDescriptionInput.classList.remove("is-invalid")
        descAlert.classList.add("d-none")
     return true
    }
    else{
        productDescriptionInput.classList.add("is-invalid")   
        productDescriptionInput.classList.remove("is-valid") 
        descAlert.classList.remove("d-none")  
        return false
    }
}
function addCols(i){
    let regex=new RegExp(productSearchInput.value,"ig")
   return ` <div class="col-md-3 ">
                    <div class="card">
                    <img src="${productList[i].image}" alt="${productList[i].name}">
                    <div class="card-body">
                        <span class="badge bg-info">ID${i}</span>
                        <h3 class="card-title">${productList[i].name.replace(regex,(match)=>`<span class="bg-danger">${match}</span>`)}</h3>
                        <h4 class="product-price"> ${productList[i].price}</h4>
                        <h4 class="product-category"> ${productList[i].category}</h4>
                        <p class="product-description"> ${productList[i].description}</p>
                    </div>
                    <div class="card-footer">
                        <button onclick="updateProduct(${i})" type="button" class="btn btn-outline-warning">
                            <i class="fa fa-edit"></i>
                        </button>
                        <button onclick="deleteProduct(${i})" type="button" class="btn btn-outline-danger">
                            <i class="fa fa-trash"></i>
                        </button>
                    </div>
                </div>
               </div>`
} 
    
     

    

