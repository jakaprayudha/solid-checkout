import "./index.css";
import { createSignal, createEffect } from "solid-js";
import { createCart } from "./cart";

export default function App() {
  const cart = createCart();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <header style={styles.header}>
          <h2 style={styles.title}>Checkout</h2>
          <span style={styles.badge}>Secure</span>
        </header>

        {/* Items */}
        <section style={styles.section}>
          {cart.items().map(item => (
            <ItemRow item={item} />
          ))}
        </section>

        {/* Voucher */}
        <section style={styles.section}>
          <label style={styles.label}>Voucher</label>
          <input
            style={styles.input}
            placeholder="HEMAT50"
            value={cart.voucher()}
            onInput={e => cart.setVoucher(e.target.value.toUpperCase())}
          />
          {cart.discount() === 0 && cart.voucher() && (
            <small style={styles.helper}>
              Voucher belum memenuhi syarat
            </small>
          )}
        </section>

        {/* Summary */}
        <section style={styles.summary}>
          <PriceLine label="Subtotal" value={cart.subtotal()} />
          <PriceLine label="Pajak (11%)" value={cart.tax()} />

          {cart.discount() > 0 && (
            <PriceLine
              label="Diskon"
              value={-cart.discount()}
              danger
            />
          )}
        </section>

        {/* Total */}
        <section style={styles.totalBox}>
          <span>Total</span>
          <PriceLine value={cart.total()} big />
        </section>

        {/* Action */}
        <button style={styles.payBtn}>Bayar Sekarang</button>

        <footer style={styles.footer}>
          🔒 Pembayaran aman & terenkripsi
        </footer>
      </div>
    </div>
  );
}

/* ======================= */
/* Components              */
/* ======================= */

function ItemRow(props) {
  const [qty, setQty] = props.item.qty;

  return (
    <div style={styles.item}>
      <div>
        <div style={styles.itemName}>{props.item.name}</div>
        <div style={styles.itemPrice}>
          Rp {props.item.price.toLocaleString()}
        </div>
      </div>

      <div style={styles.qty}>
        <button
          style={styles.qtyBtn}
          onClick={() => setQty(q => Math.max(1, q - 1))}
        >
          −
        </button>
        <span>{qty()}</span>
        <button
          style={styles.qtyBtn}
          onClick={() => setQty(q => q + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}

function PriceLine(props) {
  const [prev, setPrev] = createSignal(props.value);
  const [trend, setTrend] = createSignal("");

  createEffect(() => {
    if (props.value > prev()) setTrend("up");
    if (props.value < prev()) setTrend("down");
    setPrev(props.value);
  });

  return (
    <div style={styles.line}>
      {props.label && <span>{props.label}</span>}
      <span
        style={{
          ...styles.price,
          fontSize: props.big ? "22px" : "14px",
          color: props.danger
            ? "#e11d48"
            : trend() === "up"
            ? "#16a34a"
            : trend() === "down"
            ? "#dc2626"
            : "#0f172a",
          transform:
            trend() === "up"
              ? "scale(1.05)"
              : trend() === "down"
              ? "scale(0.96)"
              : "scale(1)"
        }}
      >
        Rp {props.value.toLocaleString()}
      </span>
    </div>
  );
}

/* ======================= */
/* Styles (Design System)  */
/* ======================= */

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top, #e0f2fe, #f8fafc)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    width: "420px",
    background: "#ffffff",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 30px 60px rgba(15,23,42,.12)"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },
  title: {
    fontSize: "22px",
    fontWeight: 700
  },
  badge: {
    fontSize: "12px",
    background: "#dcfce7",
    color: "#166534",
    padding: "4px 8px",
    borderRadius: "999px"
  },
  section: {
    marginBottom: "20px"
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 0",
    borderBottom: "1px solid #e5e7eb"
  },
  itemName: {
    fontWeight: 600
  },
  itemPrice: {
    fontSize: "12px",
    color: "#64748b"
  },
  qty: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  qtyBtn: {
    width: "28px",
    height: "28px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
    cursor: "pointer"
  },
  label: {
    fontSize: "12px",
    color: "#475569",
    marginBottom: "6px",
    display: "block"
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1"
  },
  helper: {
    fontSize: "12px",
    color: "#dc2626"
  },
  summary: {
    borderTop: "1px dashed #e5e7eb",
    paddingTop: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },
  line: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  price: {
    transition: "all .2s ease",
    fontWeight: 600
  },
  totalBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "20px"
  },
  payBtn: {
    marginTop: "20px",
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background:
      "linear-gradient(135deg,#2563eb,#4f46e5)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: 700,
    cursor: "pointer"
  },
  footer: {
    marginTop: "14px",
    fontSize: "12px",
    textAlign: "center",
    color: "#64748b"
  }
};