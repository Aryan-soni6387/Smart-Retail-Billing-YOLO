import React, { useState, useEffect } from "react";
import qrcode from "qrcode";
import productsData from "../products.json"; // JSON database

// import sampleImage from "../assets/sample.png";

export default function CheckoutPanel() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(productsData);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

async function handleQR() {
  const upiID = "kanadelenyadri@oksbi";  
  const payeeName = "LenyadriKanade";   

  const upiString = `upi://pay?pa=${upiID}&pn=${payeeName}&am=${total}&cu=INR`;

  const dataUrl = await qrcode.toDataURL(upiString);

  const w = window.open();
  w.document.write(`
    <h3>Scan & Pay</h3>
    <img src="${dataUrl}" style="max-width: 300px; border-radius: 12px;" />
    <p>Total: ₹${total}</p>
  `);
}

  async function handleDownloadBill() {
    if (window.electronAPI?.saveBillPDF) {
      const savedPath = await window.electronAPI.saveBillPDF(cart, total);
      if (savedPath) alert(`Bill saved to:\n${savedPath}`);
      else alert(" Bill download canceled.");
    } else {
      navigate("/error")
    }
  }






  return (
    <div className="frame-card">
      <div className="bill-box">
        <table className="bill-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, i) => (
              <tr key={i}>
                <td>{item.product}</td>
                <td>{item.qty}</td>
                <td>₹{item.price}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan="2">TOTAL</th>
              <th>₹{total}</th>
            </tr>
          </tfoot>
        </table>
      </div>

      <button className="generate-btn" onClick={handleQR}>
        
        Generate QR
      </button>
      <button className="download-btn" onClick={handleDownloadBill}>
          Download Bill
        </button>
    </div>
  );
}

