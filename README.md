# 臺大醫院影像醫學部｜檢查前衛教影片入口

公開衛教影片入口網站（GitHub Pages）：  
https://harrywei90716.github.io/ntuh-imaging-videos/

## 架構說明（Git 不紀錄影片檔）

- **Git 儲存庫**：只存放入口網頁（`index.html`）、院徽與封面圖（`assets/`）及自動部署腳本（`.github/workflows/deploy-pages.yml`）；所有 `.mp4` 均列於 `.gitignore`，不會進入 Git 歷史紀錄。
- **影片檔案**：存放於本儲存庫的 **GitHub Release（tag: `videos-v1`）** 資產區。
- **自動發布**：GitHub Actions 在部署 GitHub Pages 時，會自動從 `videos-v1` 下載 6 支影片並與入口網頁一起打包上線，確保 iPhone Safari、Android Chrome 與 LINE 內建瀏覽器皆可流暢串流播放。

## 網址分流參數

- **總入口（CT + MRI）**：`https://harrywei90716.github.io/ntuh-imaging-videos/`
- **CT 電腦斷層專用**：`https://harrywei90716.github.io/ntuh-imaging-videos/?exam=ct`
- **MRI 磁振造影專用**：`https://harrywei90716.github.io/ntuh-imaging-videos/?exam=mri`
- **直達特定語言**（範例）：`?exam=ct&lang=taigi`、`?exam=mri&lang=en`

## 日後如何更新影片（免動 Git 歷史）

1. 將新影片轉為 `faststart` 封裝並依檔名規則命名：
   - `ct-zh.mp4`、`ct-taigi.mp4`、`ct-en.mp4`
   - `mri-zh.mp4`、`mri-taigi.mp4`、`mri-en.mp4`
2. 覆蓋上傳至 Release `videos-v1`：
   ```bash
   gh release upload videos-v1 ct-zh.mp4 --clobber
   ```
3. 到 GitHub Actions 手動點擊 **Deploy Video Portal to GitHub Pages → Run workflow**（或編輯 Release 儲存即可自動觸發重新部署）。
