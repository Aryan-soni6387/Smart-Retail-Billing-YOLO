const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  openFile: () => ipcRenderer.invoke("dialog:openFile"),
  saveImageCopy: (srcPath) => ipcRenderer.invoke("saveImageCopy", srcPath),
  saveBillPDF: (cart, total) => ipcRenderer.invoke("saveBillPDF", cart, total),
  runPython: (imgPath) => ipcRenderer.invoke("run-python", imgPath),
   clearProducts: () => ipcRenderer.invoke("clearProducts"),
   deleteImageFile: (filePath) => ipcRenderer.invoke("deleteImageFile", filePath)
 
});
