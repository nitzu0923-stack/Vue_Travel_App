# Vue_Travel_App

## 更新時間(2026/07/14)

## 進度

- 修改基礎元件部分功能(於git參考)
- 新增登入/註冊頁
- 新增"刪除許願池"的功能
- 新增"減少天數彈窗"
- 新增"交換天數彈窗"

## 專案狀況

開始處理後端資料表，使用nestjs + prisma + supabase，短時間內這個專案不會更新，後端部分從0學起需要一小段時間，但做完會馬上回來處理其餘的事項。

------------------------------------------------------------
## 更新時間(2026/07/08)

## 未來展望

- 增加後端處理(Postgre + Prisma + Nestjs)
- 新增後臺介面(element-plus + vue3)

## 專案說明

- 彈窗元件與採用命令式的架構，這樣專案當中撰寫元件時，無須刻意寫出彈窗，元件更可以重複利用於頁面或彈窗中
- 提示元件採用命令式的架構並使用動態掛載的方式處理，可以再多個元件輕鬆寫出提示
- 基礎元件測試使用router的方式抓取testComponents/底下的所有元件，可以避免測試時git merge conflict

## 尚未完成

- 登入/註冊頁
- 多數頁面
- 狀態管理優化，減少過度依賴全域 Store，改為由元件自身處理或使用composable
- 因此APP沒有設計，全部獨立進行，目前沒有特別製作RWD，請先以電腦為主
- API(目前都暫時用假資料代替，連express都還沒製作)
- 行程CRUD功能
- 編輯移動過程彈窗

## Google Map 錯誤問題 

- Google Maps因金鑰問題故此處無法給金鑰，請自行取得Google Map金鑰後，放進env，VITE_GOOGLE_MAPS_API_KEY=

## 快速啟動 (Quick Start)

- npm install
- 新增.env.local檔案並加入，VITE_GOOGLE_MAPS_API_KEY=您的_Google_Maps_API_Key
- npm run dev