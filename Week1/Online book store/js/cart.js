var cartWindow = window.parent;

if (cartWindow == window || !cartWindow.bookCart) {
    cartWindow.bookCart = [];
}

var cart = cartWindow.bookCart;

function getBookDetails(card) {
    var info = card.getElementsByClassName("book-info")[0];
    var title = info.getElementsByTagName("h3")[0].textContent;
    var paragraphs = info.getElementsByTagName("p");
    var author = paragraphs[0].textContent;
    var priceText = card.getElementsByClassName("price")[0].innerHTML;
    var price = parseInt(priceText.replace(/[^0-9]/g, ""), 10);
    var image = card.getElementsByTagName("img")[0];

    return {
        title: title,
        author: author,
        price: price,
        image: image.src
    };
}

function findCartItem(book) {
    var i;

    for (i = 0; i < cart.length; i++) {
        if (cart[i].title == book.title && cart[i].author == book.author) {
            return i;
        }
    }

    return -1;
}

function renderProductControls() {
    var cards = document.getElementsByClassName("book-card");
    var i;

    for (i = 0; i < cards.length; i++) {
        var book = getBookDetails(cards[i]);
        var controls = cards[i].getElementsByClassName("cart-controls")[0];

        var cartIndex = findCartItem(book);

        if (cartIndex != -1) {
            controls.innerHTML =
                '<div class="quantity-controls">' +
                '<button type="button" class="quantity-button" aria-label="Decrease quantity" onclick="changeQuantity(' + cartIndex + ', -1)">−</button>' +
                '<span class="quantity-count">' + cart[cartIndex].quantity + '</span>' +
                '<button type="button" class="quantity-button" aria-label="Increase quantity" onclick="changeQuantity(' + cartIndex + ', 1)">+</button>' +
                '</div>';
        }
    }
}

function addToCart(title, author, price, image) {
    var book = {
        title: title,
        author: author,
        price: price,
        image: image
    };
    var cartIndex = findCartItem(book);

    if (cartIndex == -1) {
        book.quantity = 1;
        cart.push(book);
    } else {
        cart[cartIndex].quantity = cart[cartIndex].quantity + 1;
    }

    render();
}

function changeQuantity(cartIndex, amount) {
    cart[cartIndex].quantity = cart[cartIndex].quantity + amount;

    if (cart[cartIndex].quantity == 0) {
        cart.splice(cartIndex, 1);
    }

    render();
}

function renderCart() {
    var cartBody = document.getElementById("cart-items");

    if (!cartBody) {
        return;
    }

    var rows = "";
    var total = 0;
    var i;

    for (i = 0; i < cart.length; i++) {
        rows = rows +
            "<tr>" +
            "<td>" + (i + 1) + "</td>" +
            '<td><img class="cart-book-image" src="' + cart[i].image + '" alt="' + cart[i].title + '"></td>' +
            "<td>" + cart[i].title + "</td>" +
            "<td>" + cart[i].author + "</td>" +
            "<td>₹" + cart[i].price + "</td>" +
            "<td>" +
            '<div class="quantity-controls">' +
            '<button type="button" class="quantity-button" aria-label="Decrease quantity" onclick="changeQuantity(' + i + ', -1)">−</button>' +
            '<span class="quantity-count">' + cart[i].quantity + "</span>" +
            '<button type="button" class="quantity-button" aria-label="Increase quantity" onclick="changeQuantity(' + i + ', 1)">+</button>' +
            "</div>" +
            "</td>" +
            "</tr>";

        total = total + cart[i].price * cart[i].quantity;
    }

    cartBody.innerHTML = rows;
    document.getElementById("cart-total").innerHTML = "₹" + total;

    if (cart.length == 0) {
        document.getElementById("empty-cart").style.display = "block";
        document.getElementById("cart-table-wrap").style.display = "none";
        document.getElementById("checkout-bar").style.display = "none";
    } else {
        document.getElementById("empty-cart").style.display = "none";
        document.getElementById("cart-table-wrap").style.display = "block";
        document.getElementById("checkout-bar").style.display = "flex";
    }
}

function checkout() {
    alert("Order Placed!");
}

function render() {
    renderProductControls();
    renderCart();
}

var checkoutButton = document.getElementById("checkout-button");

if (checkoutButton) {
    checkoutButton.onclick = checkout;
}

render();
