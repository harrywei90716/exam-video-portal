# 臺大醫院影像醫學部｜檢查前衛教影片入口

公開衛教影片入口網站（GitHub Pages）：  
https://harrywei90716.github.io/ntuh-imaging-videos/

## 架構說明（Git 不紀錄影片檔）

- **Git 儲存庫**：只存放入口網頁（`index.html`）與院徽（`assets/ntuh_logo.png`），不含任何影片檔。
- **影片串流**：6 支手機直式衛教短片託管於 YouTube（不公開），透過全螢幕直式播放器嵌入，確保台灣各大電信與院內行動網路皆可秒開順播。

## 網址分流參數

- **總入口（選機器 → 選語言 → 播放）**：`https://harrywei90716.github.io/ntuh-imaging-videos/`
- **CT 電腦斷層專用**：`https://harrywei90716.github.io/ntuh-imaging-videos/?exam=ct`
- **MRI 磁振造影專用**：`https://harrywei90716.github.io/ntuh-imaging-videos/?exam=mri`

## 日後如何更換影片

直接修改 `index.html` 中 `EXAMS` 物件對應的 `ytId` 並 push 至 `main`，約 15 秒內會自動部署更新，原本印製的 QR Code 無需更換。
