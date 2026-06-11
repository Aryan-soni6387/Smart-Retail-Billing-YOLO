// main.js
const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const { spawn } = require('child_process');
const isDev = !app.isPackaged;

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 720,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity:false,
      allowRunningInsecureContent: true,
    },
  });

  if (isDev) {
    win.loadURL("http://localhost:3000");
  } else {
    win.loadFile(path.join(__dirname, "build", "index.html"));
  }
}

// ✅ Register your dialog handler BEFORE creating window
ipcMain.handle("dialog:openFile", async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ["openFile"],
    filters: [{ name: "Images", extensions: ["png", "jpg", "jpeg"] }],
  });

  if (canceled) return null;
  return filePaths[0];
});

app.whenReady().then(() => {
  resetProductsOnStartup();

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});








// for handling uploaded image


const fs = require("fs");
const os = require("os");

function resetProductsOnStartup() {
  try {
    const productFile = path.join(__dirname, "src","products.json");

    // Create the file if it doesn't exist yet
    if (!fs.existsSync(productFile)) {
      fs.writeFileSync(productFile, "[]", "utf8");
      console.log("🧾 Created new products.json and initialized it empty.");
    } else {
      // Empty existing file
      fs.writeFileSync(productFile, "[]", "utf8");
      console.log("🧹 products.json cleared on app startup.");
    }
  } catch (err) {
    console.error("⚠ Failed to reset products.json on startup:", err);
  }
}


ipcMain.handle("saveImageCopy", async (_event, srcPath) => {
  try {
    const appDir = path.join(__dirname, "testimage");
    if (!fs.existsSync(appDir)) fs.mkdirSync(appDir);

    // ✅ Get extension of uploaded file (png/jpg/jpeg)
    const ext = path.extname(srcPath);

    // ✅ Save always as testimage + original extension
    const dest = path.join(appDir, `testimage${ext}`);

    // ✅ Copy (overwrite if already exists)
    fs.copyFileSync(srcPath, dest);

    return dest; // return new saved location (e.g. uploads/testimage.png)
  } catch (err) {
    console.error("Image save error:", err);
    return null;
  }
});







// pdf upload


const PDFDocument = require("pdfkit");
// const fs = require("fs");

ipcMain.handle("saveBillPDF", async (_event, cart, total) => {
  try {
    const { canceled, filePath } = await dialog.showSaveDialog({
      defaultPath: "bill.pdf",
      filters: [{ name: "PDF Files", extensions: ["pdf"] }]
    });

    if (canceled) return null;

    const doc = new PDFDocument({ margin: 40 });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // ----------------------- HEADER -----------------------
    doc.fontSize(22).text("Retail Checkout Bill", { align: "center" }).moveDown(2);

    // ----------------------- TABLE SETTINGS -----------------------
    const tableTop = doc.y;
    const colWidths = [200, 80, 80, 80]; // Product | Qty | Price | Total Amount
    const startX = 40;

    // Draw table header background
    doc.rect(startX, tableTop, colWidths.reduce((a, c) => a + c, 0), 20).fill("#eeeeee");
    doc.fillColor("#000");

    // Header Text
    doc.fontSize(12).font("Helvetica-Bold");
    doc.text("Product", startX + 5, tableTop + 5);
    doc.text("Qty", startX + colWidths[0] + 5, tableTop + 5);
    doc.text("Price", startX + colWidths[0] + colWidths[1] + 5, tableTop + 5);
    doc.text("Total", startX + colWidths[0] + colWidths[1] + colWidths[2] + 5, tableTop + 5);

    // Draw header bottom line
    let y = tableTop + 20;
    doc.moveTo(startX, y).lineTo(startX + colWidths.reduce((a, c) => a + c, 0), y).stroke();

    // ----------------------- TABLE ROWS -----------------------
    doc.font("Helvetica").fontSize(12);

    cart.forEach((item) => {
      const rowHeight = 25;

      doc.text(item.product, startX + 5, y + 7, { width: colWidths[0] - 10 });
      doc.text(item.qty.toString(), startX + colWidths[0] + 5, y + 7);
      doc.text(`₹${item.price}`, startX + colWidths[0] + colWidths[1] + 5, y + 7);
      doc.text(`₹${item.qty * item.price}`, startX + colWidths[0] + colWidths[1] + colWidths[2] + 5, y + 7);

      // Draw row border
      y += rowHeight;
      doc.moveTo(startX, y).lineTo(startX + colWidths.reduce((a, c) => a + c, 0), y).stroke();
    });

    // ----------------------- TOTAL SECTION -----------------------
    doc.moveDown(2);
    doc.font("Helvetica-Bold").fontSize(14);
    doc.text(`TOTAL: ₹${total}`, { align: "right" });

    doc.end();
    return filePath;

  } catch (err) {
    console.error("Error saving bill PDF:", err);
    return null;
  }
});


// on click shop





ipcMain.handle("run-python", async (_event, imgPath) => {
  try {
    const pythonPath = path.join(__dirname, "Backend", "venv", "Scripts", "python.exe");
    const scriptPath = path.join(__dirname, "Backend", "main.py");
    const cwdPath = path.join(__dirname, "Backend");

   

 try {
    const productFile = path.join(__dirname,"src" ,"products.json");
    fs.writeFileSync(productFile, "[]", "utf8");
    console.log("🧹 Cleared products.json before running Python.");
  } catch (err) {
    console.error("⚠ Failed to clear products.json before detection:", err);
  }














    // Spawn python process
    return new Promise((resolve, reject) => {
      const process = spawn(pythonPath, [scriptPath, imgPath], { cwd: cwdPath });
      
      
      
      let output = "";



      process.stdout.on("data", (data) => {
        console.log("PYTHON OUTPUT:", data.toString());
      });

      process.stderr.on("data", (data) => {
        console.error("PYTHON ERROR:", data.toString());
      });

      process.on("close", (code) => {
        console.log("Python process closed with code", code);

        // ✅ Look for output image in testimage/
        const detectedPath = path.join(__dirname, "src","assets", "detection-icon.jpg");

        if (fs.existsSync(detectedPath)) {
          const normalized = detectedPath.replace(/\\/g, "/");
          const fileUrl = `file:///${normalized}`;
          console.log("✅ Returning detected image:", fileUrl);
          resolve(fileUrl);resolve(output);
        } else {
          console.error("❌ Detection image not found:", detectedPath);
          resolve(null);
        }
      });
    });
  } catch (err) {
    console.error("❌ Python execution failed:", err);
    return null;
  }
});

// to clear products db

ipcMain.handle("clearProducts", async () => {
  try {
    const productFile = path.join(__dirname,"src", "products.json");

    // Write empty array
    fs.writeFileSync(productFile, "[]", "utf8");

    console.log("✅ products.json cleared.");
    return true;
  } catch (err) {
    console.error("⚠ Failed to clear products.json:", err);
    return false;
  }
});   




ipcMain.handle("deleteImageFile", async (_event, filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath); // delete file
      console.log("✅ Image deleted:", filePath);
      return true;
    }
    return false;
  } catch (err) {
    console.error("❌ Delete error:", err);
    return false;
  }
});