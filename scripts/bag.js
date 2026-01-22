// console.log(bagItems);
let bagItemObjects;
let origPrice;
onLoad();

function onLoad(){
    loadItemsFromId();
    displayBagItems();
    displayBagSummary();
}
 



function loadItemsFromId(){
    bagItemObjects = bagItems.map((itemId)=>{
        for(let i=0;i<items.length;i++){
            if(itemId == items[i].id)
                return items[i];
        }
    });
}

// console.log(bagItemObjects);
// 0
// : 
// {id: '001', image: 'images/1.jpg', company: 'Carlton London', item_name: 'Rhodium-Plated CZ Floral Studs', original_price: 1045, …}
// 1
// : 
// {id: '005', image: 'images/5.jpg', company: 'Roadster', item_name: 'Pure Cotton T-shirt', original_price: 1399, …};

function displayBagItems(){
    const bagItemsContainer = document.querySelector(".bag-items-container");

    if(bagItems.length==0){displayNoItemInBag();}

    let bagHtml = ``;
    bagItemObjects.forEach(item => {
        // console.log(item);
        bagHtml += getItemHtml(item);
    });
    

    bagItemsContainer.innerHTML = bagHtml;    
}

function getItemHtml(item){
    let itemHtml = `
            <div class="bag-item-container">
                <div class="item-left-part">
                <img class="bag-item-img" src="${item.image}">
                </div>
                <div class="item-right-part">
                <div class="company">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price-container">
                    <span class="current-price">Rs ${item.current_price}</span>
                    <span class="original-price">Rs ${item.original_price}</span>
                    <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
                </div>
                <div class="return-period">
                    <span class="return-period-days">${item.return_period} days</span> return available
                </div>
                <div class="delivery-details">
                    Delivery by
                    <span class="delivery-details-days">${item.delivery_date}</span>
                </div>
                </div>

                <div class="remove-from-cart" onClick="deleteBagItem(${item.id});">X</div>
            </div>   
    `
    return itemHtml;
}

function deleteBagItem(id){
    console.log("deteltedd");
    bagItems = bagItems.filter(num => num!== id);
    localStorage.setItem("bagItems",JSON.stringify(bagItems));
    onLoad();
}

function displayBagSummary(){
    let bagSummary = document.querySelector(".bag-summary");

    let origPrice = 0;
    let discountPrice =0;
    
    bagItemObjects.forEach(item=>{
        origPrice +=  item.original_price;
        discountPrice += item.original_price- item.current_price;

    })

    let totalPrice = origPrice- discountPrice;
    let convenienceFee = 99;
    if (totalPrice>1000){
        convenienceFee = (bagItems.length)*10;
        totalPrice +=convenienceFee;
    }

    
    let summaryHtml =  `
        <div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (2 Items) </div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">Rs ${origPrice}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount">-Rs ${discountPrice}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs ${convenienceFee}</span>
            </div>
            <hr>
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">Rs ${totalPrice}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>
    `;

    bagSummary.innerHTML = summaryHtml;
}

function displayNoItemInBag(){
    const bagPage = document.querySelector(".bag-page");

    let html = `
     <div class="empty-bag">
        <img class="empty-bag-img" src="../images/empty-bag.webp" alt="empty-bag-image">
        <h3>Hey, it feels so light!</h3>
        <h5>There is nothing in your bag. Let's add some items.</h5>
        <button class="go-to-home-btn" > <a href="../index.html">Go to Home</a></button>
    </div>
    `

    bagPage.innerHTML=html;
}