let bagItems;
onLoad();
function onLoad(){
 let itemInStr = localStorage.getItem('bagItems');
  bagItems = itemInStr ? JSON.parse(itemInStr) : [];
    displayItemOnHomePage();
    displayBagIcon();
}
displayBagIcon();
function addToBag(itemId){
bagItems.push(itemId);
localStorage.setItem('bagItems',JSON.stringify(bagItems));
displayBagIcon();
}
function displayBagIcon(){
    let bagElement = document.querySelector('.bag-item-count');
    if(bagItems.length>0){
         bagElement.style.visibility = 'visible';
           bagElement.innerHTML = bagItems.length;
    }else{
        bagElement.style.visibility = 'hidden';
    }

}
function displayItemOnHomePage(){
let itemContainerElement = document.querySelector('.items-container');
if(!itemContainerElement){
    return;
}

let innerHtml = '';
items.forEach(item=>{
    innerHtml+= `
     <div class="item-container">
            <img class="item-image" src="${item.item_image}" alt="item-image">
                <div class="rating">${item.rating.stars} ⭐| ${item.rating.noOfReview}</div>
                <div class="company-name">${item.company_name}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price">
                    <span class="current-price">Rs ${item.current_price}</span>
                    <span class="original-price">Rs  ${item.original_price}</span>
                    <span class="discount">( ${item.discount}% OFF)</span>
                </div>
                <button class="btn-add-bag" onclick="addToBag(${item.id})">Add to Bag</button>
        </div>
    
      </div>`
});
itemContainerElement.innerHTML = innerHtml;
};