import { rupiah } from "./format.js";

export function addToCart(cart, category, item, quantity) {
  const existingItem = cart.find(
    (cartItem) => cartItem.category === category && cartItem.id === item.id
  );

  if (existingItem) {
    existingItem.quantity += quantity;
    existingItem.subtotal = existingItem.price * existingItem.quantity;
    return;
  }

  cart.push({
    category: category,
    id: item.id,
    name: item.name.trim(),
    price: item.price,
    quantity: quantity,
    subtotal: item.price * quantity,
  });
}

export function cartTotal(cart) {
  return cart.reduce((total, item) => total + item.subtotal, 0);
}

export function cartMenu(cart) {
  console.log("\n===== Keranjang =====");
  if (cart.length === 0) {
    console.log("Keranjang masih kosong.\n");
    return;
  }

  cart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name.padEnd(15)} ${rupiah(item.price).padStart(12)} x${item.quantity} = ${rupiah(item.subtotal)}`
    );
  });
  console.log(`Total: ${rupiah(cartTotal(cart))}\n`);
}
