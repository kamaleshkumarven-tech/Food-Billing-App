
let items = [];

function addItem(name, price) {
    let item = items.find(i => i.name === name);

    if (item) {
        item.qty++;
    } else {
        items.push({ name, price, qty: 1 });
    }

    displayBill();
}

function displayBill() {
    let bill = document.getElementById("bill");
    bill.innerHTML = "";

    let subtotal = 0;

    items.forEach((item, index) => {
        let total = item.price * item.qty;
        subtotal += total;

        bill.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
                <td>
                    <button onclick="changeQty(${index}, -1)">-</button>
                    ${item.qty}
                    <button onclick="changeQty(${index}, 1)">+</button>
                </td>
                <td>₹${total}</td>
                <td>
                    <button onclick="removeItem(${index})">X</button>
                </td>
            </tr>
        `;
    });

    let gst = subtotal * 0.05;
    let grandTotal = subtotal + gst;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("gst").innerText = gst.toFixed(2);
    document.getElementById("total").innerText = grandTotal.toFixed(2);
}

function changeQty(index, value) {
    items[index].qty += value;

    if (items[index].qty <= 0) {
        items.splice(index, 1);
    }

    displayBill();
}

function removeItem(index) {
    items.splice(index, 1);
    displayBill();
}

function generateBill() {
    if (items.length === 0) {
        document.getElementById("message").innerText =
            "Please select food items!";
        return;
    }

    document.getElementById("message").innerText =
        "Bill Generated Successfully!";
}