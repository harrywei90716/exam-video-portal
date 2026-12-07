# 臺大醫院影像醫學部｜檢查前衛教影片入口

## 兩個獨立入口網址（直接選語言播放）

- **電腦斷層（CT）**：https://harrywei90716.github.io/ntuh-imaging-videos/ct/
- **磁振造影（MRI）**：https://harrywei90716.github.io/ntuh-imaging-videos/mri/

（各自支援 `?lang=zh`、`?lang=taigi`、`?lang=en` 直達特定語言）

## 架構說明（Git 不紀錄影片檔）

- **Git 儲存庫**：僅存放網頁原始碼（`ct/index.html`、`mri/index.html`、`assets/`），不含任何影片檔。
- **影片串流**：6 支手機直式衛教短片託管於 YouTube（不公開），透過 100% 滿版直式播放器嵌入，確保台灣行動網路秒開順播。

## 日後如何更換影片

直接修改 `ct/index.html` 或 `mri/index.html` 內對應語言的 `ytId` 並 push 至 `main`，約 15 秒即自動更新，原本印製的 QR Code 無需更換。
