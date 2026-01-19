import { createSignal, createMemo } from "solid-js";

export function createCart() {
  const [items, setItems] = createSignal([
    { id: 1, name: "Premium Course", price: 150000, qty: createSignal(1) },
    { id: 2, name: "E-book Advanced", price: 80000, qty: createSignal(1) }
  ]);

  const [voucher, setVoucher] = createSignal("");

  const subtotal = createMemo(() =>
    items().reduce(
      (sum, item) => sum + item.price * item.qty[0](),
      0
    )
  );

  const discount = createMemo(() => {
    if (voucher() === "HEMAT50" && subtotal() >= 300000) {
      return 50000;
    }
    return 0;
  });

  const tax = createMemo(() => subtotal() * 0.11);

  const total = createMemo(
    () => subtotal() - discount() + tax()
  );

  return {
    items,
    voucher,
    setVoucher,
    subtotal,
    discount,
    tax,
    total
  };
}