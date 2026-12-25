let inputProducts = document.querySelectorAll("input");
let cartProducts = document.querySelector(".cartProducts");
console.log(inputProducts);
let input = document.querySelector("#productImage");
let btnAdd = document.querySelector(".btnAdd");
console.log(cartProducts);
let btninput = document.querySelector(".btninput");
let btnSave = document.querySelector(".btnSave");

let i = 0;
// لكود هذا لاضافة المنتجات الي المصفوفوة من غير ما تنحف المنتجات السابقة 
let arrayProducts = JSON.parse(
    localStorage.getItem("arrayProducts")
) || [];
console.log(arrayProducts);
console.log(Array.isArray(arrayProducts));
let editId = null;

let arrayProductsLenght = arrayProducts.length;
    console.log(arrayProductsLenght);
// حدث الضغظ علئ زر اضافة المنتجات
btnAdd.onclick = function(){
	createPro()
	// clearInputs;
}

let numQuantity = document.querySelector(".numQuantity");
let btnZ =  document.querySelector(".btn-Z");
let btnN = document.querySelector(".btn-N");
var count = 1;
numQuantity.textContent = count;
btnZ.onclick = function(){
	numQuantity.textContent  =  count = count + 1;
}

btnN.onclick = function(){
	if(count > 1){
	numQuantity.textContent  =  count = count - 1;}
}

function createPro() {

    let file = input.files[0];
    let reader = new FileReader();
  
    reader.onload = function () {

        let ImageData = reader.result;

        let products = {
		    id: Date.now(),
            name: inputProducts[0].value,
            Image: ImageData,
            price: inputProducts[1].value,
            category: inputProducts[2].value,
            quantity: count
        };
    arrayProducts.push(products);    
		
    //div
	let createDivOfProducts = document.createElement("div");
	createDivOfProducts.classList.add("cart");
	cartProducts.append(createDivOfProducts);
	
	// Name Products //
	let createNameOfProducts = document.createElement("h3");
	createNameOfProducts.textContent = inputProducts[0].value;
	createDivOfProducts.append(createNameOfProducts);
   	
	// img Products //
	// let input = document.querySelector("#productImage");
	let createImageOfProducts = document.createElement("img");
	createImageOfProducts.src = ImageData;
	createDivOfProducts.append(createImageOfProducts);
	
	// Price Products //
    let createPriceOfProducts = document.createElement("h4");
	createPriceOfProducts.textContent = inputProducts[1].value;
	createDivOfProducts.append(createPriceOfProducts);
	
	// Category Products //
	let createCategoryOfProducts = document.createElement("h4");
	createCategoryOfProducts.textContent = inputProducts[2].value;
	createDivOfProducts.append(createCategoryOfProducts);
	
	// button edit
	let btnEdit = document.createElement("button");
	btnEdit.textContent = "Edit";
	btnEdit.setAttribute('data-index', arrayProducts.length - 1);
	btnEdit.setAttribute("data-id" , products.id);
	createDivOfProducts.append(btnEdit);
	btnEdit.onclick = editProduct;
	// button del
	let btnDel = document.createElement("button");
	btnDel.textContent = "Delete";
	btnDel.setAttribute('data-index', arrayProducts.length - 1);
	createDivOfProducts.append(btnDel);
	btnDel.onclick = delProduct;

	let createQUNOfProducts = document.createElement("span");
	createQUNOfProducts.textContent = ` Qountity:  ${count}`;
	createDivOfProducts.append(createQUNOfProducts);
	
        localStorage.setItem(
            "arrayProducts",
            JSON.stringify(arrayProducts)
        );
		 clearInputs();
		
    };
	 
reader.readAsDataURL(file);
	
}
console.log(arrayProducts);
function clearInputs(){
	  inputProducts.forEach(input => {
        input.value = "";
    });
	count = 1;
	numQuantity.textContent = count ;
}
function onloaded(){
	
	//div
	for(let i = 0; i < arrayProducts.length; i++){
	let createDivOfProducts = document.createElement("div");
	createDivOfProducts.classList.add("cart");
	cartProducts.append(createDivOfProducts);
	
	// Name Products //
	let createNameOfProducts = document.createElement("h3");
	createNameOfProducts.textContent = arrayProducts[i].name;
	createDivOfProducts.append(createNameOfProducts);
   	
	
	// img Products //
	let input = document.querySelector("#productImage");
	let createImageOfProducts = document.createElement("img");
	createImageOfProducts.src = arrayProducts[i].Image;
	createDivOfProducts.append(createImageOfProducts);
	
	// Price Products //
    let createPriceOfProducts = document.createElement("h4");
	createPriceOfProducts.textContent = arrayProducts[i].price;
	createDivOfProducts.append(createPriceOfProducts);
	
	// Category Products //
	let createCategoryOfProducts = document.createElement("h4");
	createCategoryOfProducts.textContent = arrayProducts[i].category;
	createDivOfProducts.append(createCategoryOfProducts);
	
	
	// button edit
	let btnEdit = document.createElement("button");
	btnEdit.textContent = "Edit";
	// btnEdit.setAttribute("data-index", i);
	btnEdit.setAttribute("data-id",arrayProducts[i].id);
	
	createDivOfProducts.append(btnEdit);
	btnEdit.onclick = editProduct;
	// button del
	let btnDel = document.createElement("button");
	btnDel.textContent = "Delete";
	btnDel.setAttribute("data-index", i);
	createDivOfProducts.append(btnDel);
	btnDel.onclick = delProduct;
	
	let createQUNOfProducts = document.createElement("span");
	createQUNOfProducts.textContent = ` Qountity:  ${arrayProducts[i].quantity}`;
	createDivOfProducts.append(createQUNOfProducts);
	}
}
window.onload = onloaded;

function delProduct(e){
	arrayProducts.forEach( (pro,index) =>{
	if(index == e.target.getAttribute("data-index")){
	// الغاء 
	let prodel = arrayProducts[index];//
	arrayProducts.splice(index, 1);
	
	e.target.parentElement.remove();
	
	}
	});
	localStorage.setItem(
            "arrayProducts",
            JSON.stringify(arrayProducts)
        );
		
btnDel.forEach( (del,index) =>{
		del.setAttribute("data-index",index);
});
}

function editProduct(e){
	let pro = JSON.parse(localStorage.getItem('arrayProducts'));
	pro.forEach((obj,id) =>{
		let idobj = obj.id;
		if(idobj == e.target.getAttribute("data-id")){
			editId = idobj;
			    let file = input.files[0];
			    let reader = new FileReader();
				if(input.files[0] !== undefined){
				reader.onload = function (){
					obj.Image = reader.result;
					localStorage.setItem('arrayProducts', JSON.stringify(pro));
				}
				reader.readAsDataURL(file);
				}
		inputProducts[0].value = obj.name;
		inputProducts[1].value = obj.price;
		inputProducts[2].value = obj.category;
		numQuantity.textContent = obj.quantity;
		console.log(idobj);
		}
	})
    btnSave.style.cssText = `display: block;`
}
 
function saveEdit(){
	let product = arrayProducts.find(product => product.id == editId);
	
	     product.name = inputProducts[0].value;
		 product.price = inputProducts[1].value; 
		 product.category = inputProducts[2].value;
		 product.quantity = numQuantity.textContent;
     	localStorage.setItem('arrayProducts', JSON.stringify(arrayProducts));
	clearInputs();
}
btnSave.onclick = saveEdit;
 // if(editId == null){
        // arrayProducts.push(products);
		// }else{
		// let findProduct = arrayProducts.find((product)=>{
			// return product.id == editId;
		// });
		// findProduct.name = inputProducts[0].value ;
		// findProduct.price = inputProducts[1].value ;
		// findProduct.category = inputProducts[2].value ;
		// findProduct.quantity = numQuantity.textContent;
		// }