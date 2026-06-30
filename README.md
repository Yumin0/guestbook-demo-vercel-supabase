# 組合4：程式碼在 GitHub，部署在 Vercel，資料庫在 Supabase

正規的「前後端框架 + 雲端資料庫」架構：Next.js 同時包含前端頁面與後端 API Route，資料存在 Supabase（Postgres）。透過 GitHub 串接 Vercel，`git push` 後自動建置部署。

## 前置條件

1. 在 [supabase.com](https://supabase.com) 建一個新專案。
2. 到 SQL Editor，貼上並執行 `supabase/schema.sql` 建立 `entries` 資料表。
3. 到 Project Settings → API，記下：
   - Project URL（對應 `SUPABASE_URL`）
   - `service_role` secret key（對應 `SUPABASE_SERVICE_ROLE_KEY`，**不是** `anon` key）

## 本機開發

```bash
cp .env.local.example .env.local
# 編輯 .env.local，填入上面記下的 SUPABASE_URL 與 SUPABASE_SERVICE_ROLE_KEY
npm install
npm run dev
```

開 http://localhost:3000 確認表單送出、列表讀取都正常。

## 部署到 Vercel（經過 GitHub）

1. 在 GitHub 開一個新 repository，把這個資料夾的內容 push 上去（`.env.local` 因為在 `.gitignore` 裡不會被上傳）。
2. 到 [vercel.com](https://vercel.com) → Add New Project → 選擇剛剛的 GitHub repo → Import。
3. 在 Vercel 專案的 Settings → Environment Variables，新增：
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. 部署完成後拿到 `https://<專案>.vercel.app` 網址。之後每次 `git push` 到主分支，Vercel 都會自動重新建置部署。

## 重點教學觀念

- `service_role` key 擁有資料庫最高權限、會繞過 Row Level Security，因此只能寫在 API Route（伺服器端）讀取的環境變數裡，絕對不能放進任何 client component 或前端打包出去的 JS。
- `.env.local` 不會被 git 追蹤（見 `.gitignore`），正式環境的金鑰改放在 Vercel 後台的 Environment Variables，由 Vercel 在建置/執行時注入，瀏覽器永遠看不到實際值。
- 跟 [06-vercel-cli-supabase](../06-vercel-cli-supabase/) 對照，可以看到「有沒有經過 GitHub」差在版本歷史、自動部署、PR 預覽網址、程式碼備份這幾點，細節見根目錄 README。
