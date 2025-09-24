// Esports Arena catalog (price per unit)
const products = [
  { id: 201, name: "Pro Mouse (wired)",   category: "gear",    price: 39.99 },
  { id: 202, name: "Team Jersey",         category: "apparel", price: 49.5  },
  { id: 203, name: "Energy Drink 6-pack", category: "snacks",  price: 12.0  },
  { id: 204, name: "Arena Day Pass",      category: "access",  price: 15.0  },
  { id: 205, name: "Switchable Keycaps",  category: "gear",    price: 19.0  }
];

// Example cart (product & quantity)
const cart = [
  { productId: 202, qty: 1 },
  { productId: 203, qty: 2 },
  { productId: 204, qty: 1 },
  { productId: 205, qty: 1 }
];

// Try: "regular", "student", "member", or "vip"
const customerType = "member";

function cents(n) {
    return Math.round(n*100)/100;
}

function getCategoryDiscount(category) {
    switch (category) {
        case "gear":
            return 0.1
            break;
        case "apparel":
            return 0.1
            break;
        case "snacks":
            return 0.08
            break;
        case "access":
            return 0.05
            break;
        default:
            return 0
            break;
    }
}

function priceAfterCategoryDiscount(product) {
    let rate = getCategoryDiscount(product.category)
    let discounted = product.price * (1 - rate)
    return cents(discounted);
}

function findProductById(id) {
  return products.find(p => p.id === id) ?? null;
}

function lineItemTotal(cartItem) {
let product = findProductById(cartItem.productId);
if (!product || cartItem <= 0) return 0;
let unit = priceAfterCategoryDiscount(product);
}

function orderSubtotal(cart) {
  let sum = cart.reduce((acc, item) => acc + lineItemTotal(item), 0);
  return cents(sum);
}

function customerAdjustmentRate(customerType) {
  switch (customerType) {
    case "student":
      return 0.03;   
    case "member":
      return 0.05;
    case "vip":
      return 0.10;  
    default:
      return 0;      
  }
}

function orderTotal(cart, customerType) {
    let sub = orderSubtotal(cart);
    let adjRate = customerAdjustmentRate(customerType);
    let final = sub * (1 - adjRate);
  return cents(final);
}

function formatCurrency(amount) {
    return "$" + amount.toFixed(2);
}

function printReceipt(cart, customerType) {
  cart.forEach(item => {
    let product = findProductById(item.productId);
    if (!product || item.qty <= 0) return;

    let unit = priceAfterCategoryDiscount(product);
    let line = cents(unit * item.qty);

    console.log(`${product.name} x${item.qty} @ ${formatCurrency(unit)} = ${formatCurrency(line)}`);
  });
}

printReceipt(cart, customerType);