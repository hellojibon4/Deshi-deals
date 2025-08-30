function getElement(id) {
    const element = document.getElementById(id);
    return element;
}


// traverse technique

const cardbtns = document.getElementsByClassName("card-actions");
for (let CardButton of cardbtns) {
    CardButton.addEventListener('click', function () {
        const productimg = CardButton.parentNode.children[0].children[0].src;
        const producttitle = CardButton.parentNode.children[1].children[1].innerText;
        const productprice = CardButton.parentNode.children[1].children[2].children[0].innerText;

        const totalPrice = getElement('total-price').innerText;
        const currenttotl = Number(productprice) + Number(totalPrice);
        getElement('total-price').innerText = currenttotl;

        const cardContainer = getElement('card-container');
        const newCard = document.createElement('div')
        newCard.innerHTML = ` <div class="newCard rounded-xl p-4 flex justify-center gap-3 items-center bg-gray-100">
                                    <img class="h-19" src="${productimg}" alt="">
                                    <div class="">
                                        <h2 class="font-bold">${producttitle}</h2>
                                        <h2 class="text-gray-400">${productprice} Tk</h2>
                                        <p></p>
                                    </div>
                                </div>`
        cardContainer.append(newCard);

        const quantity = getElement('Total-quantity').innerText;
        const currentQuantity = Number (quantity) + 1;
        getElement('Total-quantity').innerText = currentQuantity;


    });
}

document.getElementById('btn-clear').addEventListener('click', function(){
    const cardContainer = getElement('card-container');
    cardContainer.innerText = ' ';
    getElement('Total-quantity').innerText = 0;
    getElement('total-price').innerText = 0;
})

// traditional
// document.getElementById('card-btn-1').addEventListener('click', function () {
//     const titel = getElement("card-title-1").innerText;
//     const price = getElement("card-price-1").innerText;
//     console.log(titel, price)

//     const totalPrice = getElement("total-price").innerText;

//     curentTotel = Number(price) + Number(totalPrice);

//     getElement("total-price").innerText = curentTotel;

//     const cardContainer = document.getElementById("card-container");

//     const newCard = document.createElement("div");
// newCard.innerHTML = ` <div class="newCard rounded-xl p-4 flex justify-center gap-3 items-center bg-gray-100">
//                                 <img class="h-19" src="./assets/kitchen-1.png" alt="">
//                                 <div class="">
//                                     <h2 class="font-bold">${titel}</h2>
//                                     <h2 class="text-gray-400">${price} Tk</h2>
//                                     <p></p>
//                                 </div>
//                             </div>`;
//     cardContainer.appendChild(newCard);

// });






