import { createClient } from '@supabase/supabase-js';

// service_role key 會繞過 Row Level Security，等同資料庫最高權限。
// 只能在伺服器端（API Route）使用，絕對不能出現在任何 client component 或前端打包出去的程式碼裡。
// 來源：.env.local（本機開發，已被 .gitignore 排除）或 Vercel 專案的 Environment Variables（正式環境）。
export function getSupabaseServerClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error('缺少 SUPABASE_URL 或 SUPABASE_SERVICE_ROLE_KEY 環境變數');
  }
  return createClient(url, serviceRoleKey);
}
