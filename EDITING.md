# 許育禎作品集編輯指南

解壓縮後，用 VS Code 開啟整個網站資料夾，再用 Chrome 開啟 `index.html` 預覽。改完按 `Ctrl+S`，在 Chrome 重新整理。

| 要改的內容 | 檔案 |
| --- | --- |
| 首頁、自介、學歷、產學經歷或技術能力 | `index.html` |
| 首頁樣式 | `styles.css` |
| 六個專案共用的內頁樣式 | `projects/project.css` |
| 深度視訊壓縮 | `projects/compression.html` |
| RGB／IR 即時影像融合 | `projects/fusion.html` |
| 建築物外觀解析與生成 | `projects/facade.html` |
| 螢幕下指紋心率量測 | `projects/heart-rate.html` |
| 三維 CT 發炎闌尾分割 | `projects/ct.html` |
| μC/OS-II 即時排程與核心實作 | `projects/rtos.html` |
| 圖片和影片 | `media/` |

## 改文字或標籤

開啟要修改的專案 HTML，按 `Ctrl+F` 搜尋「一句話摘要」或 `Overview`、`Problem`、`Method` 等標題。修改 `<p>` 和 `</p>` 中間的文字。技術標籤在 `<ul class="project-tags">` 裡，每一行 `<li>…</li>` 是一個標籤。

## 換圖片或 Demo

把新素材放進根目錄的 `media/`。專案內頁在 `projects/` 裡，引用素材時從 `../media/` 開始。首頁則直接寫 `media/`。

- 圖片改 `<img>` 的 `src`，再更新 `alt` 和圖說。
- 影片改 `<source>` 的 `src`，再更新 `<video>` 的 `poster`、影片備用連結與圖說。例如 `../media/fusion-real-demo.mp4`。
- RGB／IR 內頁有首屏小播放器和正文大播放器。可以各放不同影片，也可以讓兩個指向同一個 MP4。
- 目前各頁的預覽影片和圖片都有示意標示。換成實測素材後，記得同步改圖說及無障礙描述。

## 同步到 GitHub Pages

把 ZIP 解壓縮，將裡面的 `index.html`、`styles.css`、`previews.js`、`projects/` 和 `media/` 上傳到 repo 根目錄，保留資料夾結構。之後只需上傳有修改的檔案，並維持它在 repo 裡原來的位置。`EDITING.md` 可以留在本機當作備忘。
