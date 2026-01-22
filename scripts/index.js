let bagItems;
onLoad();

function onLoad(){
    let bagItemsStr = localStorage.getItem("bagItems");
    bagItems = bagItemsStr? JSON.parse(bagItemsStr) : [] ;
    displayItemsOnHomePage();
    displayBagItemCount();
}

// let item ={
//     item_image: "images/1.jpg",
//     rating:{
//         stars: 4.5,
//         noOfReviews : 1400,
//     },
//     company_name: "Carlton London",
//     item_name : "Rohodium plated CZ floral studs",
//     current_price : 606,
//     original_price : 1045,
//     discount: 42,
// }




function addToBag(itemId){
    bagItems.push(itemId);
    localStorage.setItem("bagItems",JSON.stringify(bagItems));
    displayBagItemCount();
    

}

function displayBagItemCount(){
    let bagItemCount = document.querySelector(".bag-item-count");
    if(!bagItems) return;
    if(!bagItemCount) return;
    if(bagItems.length>0){
        bagItemCount.style.visibility="visible";
        bagItemCount.innerHTML = `${bagItems.length}`;
        
    }
    else{
        bagItemCount.style.visibility="hidden";
    }

}

function displayItemsOnHomePage(){
    const itemsContainerElement = document.querySelector(".items-container");
    let newHtml = ``;
    // console.log(itemsContainerElement);
    if(!itemsContainerElement) {
        return;
    }
    items.forEach((item)=>{
        newHtml+=`<div class="item-container">
                    <img class="item-image" src="${item.image}" alt="item image">
                    <div class="rating">
                        ${item.rating.stars} ⭐ | ${item.rating.count}
                    </div>
                    <div class="company-name">${item.company}</div>
                    <div class="item-name">${item.item_name}</div>
                    <div class="price">
                        <span class="current-price">Rs ${item.current_price}</span>
                        <span class="original-price">Rs ${item.original_price}</span>
                        <span class="discount">(${item.discount_percentage}% OFF)</span>
                    </div>
                    <button class="btn-add-bag" onclick="addToBag(${item.id});">Add to Bag</button>
                </div>`;

    })
    itemsContainerElement.innerHTML= newHtml;
}