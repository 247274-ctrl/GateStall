import React from "react";

const items = [
  { name: "Coffee", price: 70 },
  { name: "Water", price: 40 },
  { name: "Soda", price: 80 },
];

const css = `
  .gs-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    box-sizing: border-box;
    background: #eef6f3;
    font-family: "Segoe UI", system-ui, -apple-system, Arial, sans-serif;
  }
  .gs-card {
    width: 100%;
    max-width: 380px;
    background: #ffffff;
    border-radius: 22px;
    padding: 26px 24px 28px;
    box-shadow: 0 12px 40px rgba(60, 120, 105, 0.14);
    box-sizing: border-box;
  }
  .gs-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 18px;
    border-bottom: 1px solid #e3efeb;
  }
  .gs-title {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    color: #1f3a34;
    letter-spacing: -0.3px;
  }
  .gs-badge {
    font-size: 12px;
    font-weight: 600;
    color: #2f7a68;
    background: #dff2ec;
    padding: 6px 14px;
    border-radius: 999px;
  }
  .gs-label {
    margin: 22px 0 12px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: #7fa79b;
  }
  .gs-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .gs-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 18px;
    background: #f4faf8;
    border: 1px solid #e3efeb;
    border-left: 4px solid #8fd0bd;
    border-radius: 12px;
  }
  .gs-name {
    font-size: 15px;
    color: #4d6b63;
  }
  .gs-price {
    font-size: 17px;
    font-weight: 700;
    color: #1f6f5c;
  }
`;

export default function Shop() {
  return (
    <div className="gs-page">
      <style>{css}</style>

      <div className="gs-card">
        <div className="gs-head">
          <h1 className="gs-title">Gate Stall</h1>
          <span className="gs-badge">Open</span>
        </div>

        <p className="gs-label">Menu</p>

        <ul className="gs-list">
          {items.map((item) => (
            <li className="gs-row" key={item.name}>
              <span className="gs-name">{item.name}</span>{" "}
              <span className="gs-price">{item.price}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
