import { clear } from "node:console";

const  cartList = document.querySelector('#cartList');
const cartTotal = document.querySelector('#carTotal');
const clearButton = document.querySelector('#clearCart');

const cart = new Map();

export function addToCart(article, articles) {
    cart.set(article.id, (cart.get(article.id) ?? 0) +1);
    renderCart(articles);
}

export function renderCart(articles){
    let total =0;
    cartList.replaceChildren();

    for(const [id, quantity] of cart ){
        const article = articles.find((item) => item.id === id);
        if(!article){
            cart.delete(id);
            continue;
        }
        const sum = article.price * quantity;
        total += sum;

        const row = document.createElement('li');
        row.className = 'd-flex justify-content-between gap-3 py-1';
        const name = document.createElement('span');
        name.className ='text-break';
        name.textContent = `${quantity}  * ${article.name}`;
        const price = document.createElement('span');
        price.className = 'text-nowrap';
        price.textContent = ` ${ sum.toLocaleString(`sv-SE`)}kr `;
        row.append(name, price);
        cartList.append(row);
    }
    if (cart.size === 0){
        const empty = document.createAttribute('li');
        empty.textContent = 'Kundvagnen är tom. Tryck på lägg till på en artikel.';
        cartList.append(empty);

    }
    cartTotal.textContent = `${total.toLocaleString('sv-SE')} kr`;
    clearButton.ariaDisabled = cart.size === 0;
}

      export function setupCart(getArticles){
        clearButton.addEventListener('click', () => {
            cart.clear();
            renderCart(getArticles());
        });
    }
    

        
    
