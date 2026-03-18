create extension if not exists "pgcrypto";

create table if not exists public.transactions (
    id uuid primary key default gen_random_uuid (),
    user_id uuid not null references auth.users (id) on delete cascade,
    type text not null,
    category text,
    amount numeric(12, 2) not null,
    description text,
    created_at timestamptz not null default now(),
    constraint transactions_type_check check (
        type in (
            'Income',
            'Expense',
            'Investment',
            'Saving'
        )
    ),
    constraint transactions_category_check check (
        category is null
        or category in (
            'Food',
            'Transport',
            'Utilities',
            'Education',
            'Housing',
            'Health',
            'Other'
        )
    ),
    constraint transactions_expense_category_check check (
        type <> 'Expense'
        or category is not null
    )
);

create index if not exists transactions_user_id_created_at_idx on public.transactions (user_id, created_at desc);

create index if not exists transactions_created_at_idx on public.transactions (created_at desc);