# AI Atelier PWA

五座 AI 工作室（Muse、Grok Bot、Codex、Claude、Antigravity）的週額度儀表板，靜態 PWA，可安裝到手機主畫面、離線開啟介面。

## 隱私設計

- 本 repo **不含任何真實額度數字**。額度數據以 AES-GCM 加密後放在 `usage.enc.json`（密文），每 6 小時自動更新。
- 解密金鑰只存在使用者連結的 fragment（`#k=...`）與該裝置瀏覽器的 localStorage，不會上傳、也不在本 repo 內。
- 沒有金鑰開啟頁面只會看到鎖定畫面，不顯示任何數字。請勿把含金鑰的完整連結外傳。

## 檔案

| 檔案 | 說明 |
| --- | --- |
| `index.html` | 單檔頁面（inline CSS/JS/SVG，無外部依賴） |
| `manifest.webmanifest` | PWA manifest |
| `sw.js` | Service worker：app shell 離線快取，快照 network-first |
| `icon.svg` / `icon-192.svg` / `icon-512.svg` | App 圖示 |
| `usage.enc.json` | 加密快照（自動產生，勿手改） |

## 加密快照格式

```json
{ "v": 1, "alg": "AES-GCM", "iv": "<base64>", "data": "<base64>", "updatedAt": "<ISO>" }
```

解密後明文含 `generatedAt`、`services`（slug、name、remainingPct、resetAt、note、updatedAt）與 `history`。

## 本機匯入

頁面上的「匯入使用量」可貼上收集器 JSON 陣列（`[{service, remainingPercent, resetsAt, note}]`）或完整快照格式，僅覆寫該裝置顯示，可清除回到加密快照。
