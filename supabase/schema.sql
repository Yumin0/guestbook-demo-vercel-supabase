-- 在 Supabase 專案的 SQL Editor 執行這份 schema

create table if not exists entries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- 啟用 Row Level Security（RLS）：預設拒絕所有存取。
-- 這個 demo 的 API Route 用 service_role key 連線，service_role 會「繞過」RLS，
-- 所以即使這裡沒有開放任何 policy，API Route 依然能正常讀寫，
-- 但也因此 service_role key 絕對不能外流到前端，否則等於繞過所有保護直接開放資料庫。
alter table entries enable row level security;
