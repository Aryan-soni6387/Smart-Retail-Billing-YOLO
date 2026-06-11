import React from "react";
// import samplePdf from "../assets/sample.pdf";

export default function AboutPanel() {
  return (
    <div className="frame-card">
      <button
        style={{
          background: "linear-gradient(135deg, #f29af4, #7b83f8)",
          color: "white",
           boxShadow: "0 6px 0 rgba(23, 11, 47, 0.6)",
          padding: "10px 25px",
          borderRadius: "20px",
          fontWeight: "700",
          fontSize: "16px",
          border: "none",
          display: "block",
          margin: "0 auto 20px auto",
        }}
      >
        ABOUT US
      </button>

      <div className="about-section">
        <p>
          This project is designed to make shopping faster and smarter. Instead of scanning barcodes one by one, our system uses AI-powered object detection to automatically recognize products placed at the checkout counter.
        </p>
        <p>
          Using the YOLOv11 deep learning model, the system identifies each product in real time based on its shape, color, and packaging. Once recognized, every item is matched with its unique Stock Keeping Unit (SKU) in our database, which contains the product’s name and price. The system then automatically generates the bill — no manual scanning, no waiting in line, bringing us closer to the future of smart, automated retail.

        </p>
        <p>
          ⬛ Lenyadri Kanade - 24075052

        </p>
        <p>
        
⬛ Shreyas Pol - 24075067

        </p>
        <p>
          
⬛ Prashi Garg - 24075070

        </p>
        <p>
          
⬛ Samridhi Suman- 24075077
        </p>
       {/* <iframe src={samplePdf} width="100%" height="600px" /> */}
      </div>

      {/* <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <div style={{ background: "#eee", borderRadius: "10px", width: "40px", height: "40px" }} />
        <div style={{ background: "#ffffffff", borderRadius: "10px", width: "40px", height: "40px" }} />
        <div style={{ background: "#eee", borderRadius: "10px", width: "40px", height: "40px" }} />
      </div> */}
    </div>
  );
}
