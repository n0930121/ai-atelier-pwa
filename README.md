# AI Atelier PWA

五座 AI 工作室（Muse、Grok Bot、Codex、Claude、Antigravity）的週額度儀表板，靜態 PWA，可安裝到手機主畫面、離線開啟介面。視覺與原 AI Atelier 空間一致：五張場景圖為原空間的 3D 微縮工作室原圖（WebP 原封不動，以 base64 data URI 放在 `images.js`），版面、招牌、毛玻璃資訊條與日夜光影皆照原空間。頁首下方另有 Hermes 統籌橫幅（黑白肖像透明去背、直接疊在卡片底色上無接縫零色差；標題右側放統籌狀態大字與狀態句，下方五座迷你狀態籤與即時摘要 chips 撐滿寬度，皆由解密後的五座資料計算，Hermes 不另外計算餘額；無金鑰時只顯示圖與名稱、不顯示任何數字）。響應式含折疊手機展開的中間寬度（700–1100px）：Hermes 橫幅左右排列、五座 820px 兩欄／900px 起三欄 3+2，全頁無水平溢出。折疊合起的窄版（<700px）Hermes 改上排左肖像縮小＋右標題與統籌狀態、下方狀態籤與 chips 整寬撐滿，右側不留大片空白。

## 隱私設計

- 本 repo **不含任何真實額度數字**。額度數據以 AES-GCM 加密後放在 `usage.enc.json`（密文），每 6 小時自動更新。
- 解密金鑰只存在使用者連結的 fragment（`#k=...`）與該裝置瀏覽器的 localStorage，不會上傳、也不在本 repo 內。
- 沒有金鑰開啟頁面只會看到鎖定畫面，不顯示任何數字。請勿把含金鑰的完整連結外傳。
- 場景圖片放在公開 repo，任何人都可以下載圖片本身，但圖片不含額度數據。

## 檔案

| 檔案 | 說明 |
| --- | --- |
| `index.html` | 單檔頁面（inline CSS/JS，無外部依賴） |
| `images.js` | 五張原空間場景圖＋Hermes 黑白肖像透明去背圖（WebP base64 data URI，約 2.4MB） |
| `manifest.webmanifest` | PWA manifest |
| `sw.js` | Service worker：app shell（含 images.js）離線快取，快照 network-first |
| `icon.svg` / `icon-192.svg` / `icon-512.svg` | App 圖示 |
| `usage.enc.json` | 加密快照（自動產生，勿手改） |

## 加密快照格式

```json
{ "v": 1, "alg": "AES-GCM", "iv": "<base64>", "data": "<base64>", "updatedAt": "<ISO>" }
```

解密後明文含 `generatedAt`、`services`（slug、name、remainingPct、resetAt、note、updatedAt）與 `history`。

## 本機匯入

頁面上的「匯入使用量」可貼上收集器 JSON 陣列（`[{service, remainingPercent, resetsAt, note}]`）或完整快照格式，僅覆寫該裝置顯示，可清除回到加密快照。
