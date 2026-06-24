-- ============================================================
-- PaintCraft Database Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- PRODUCTS table
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price integer not null,           -- in paise (₹299 = 29900)
  original_price integer,
  category text not null,
  emoji text,
  pieces integer default 1,
  colors integer default 6,
  age text default '3+',
  difficulty text default 'Easy',
  badge text,
  rating numeric(2,1) default 4.5,
  review_count integer default 0,
  stock integer default 100,
  created_at timestamptz default now()
);

-- ORDERS table
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  address text not null,
  city text not null,
  pincode text not null,
  payment_method text not null default 'upi',
  items jsonb not null,             -- [{id, name, qty, price}]
  subtotal integer not null,        -- paise
  delivery integer not null default 0,
  total integer not null,           -- paise
  status text not null default 'pending',  -- pending | confirmed | shipped | delivered
  created_at timestamptz default now()
);

-- REVIEWS table
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  name text not null,
  city text not null,
  stars integer not null check (stars between 1 and 5),
  body text not null,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table products enable row level security;
alter table orders enable row level security;
alter table reviews enable row level security;

-- PUBLIC: anyone can read products & reviews
create policy "products_read" on products for select using (true);
create policy "reviews_read" on reviews for select using (true);

-- PUBLIC: anyone can place an order or write a review
create policy "orders_insert" on orders for insert with check (true);
create policy "reviews_insert" on reviews for insert with check (true);

-- ============================================================
-- SEED DATA — 8 products
-- ============================================================
insert into products (name, description, price, original_price, category, emoji, pieces, colors, age, difficulty, badge, rating, review_count, stock) values
('Safari Animals Set',    'Lion, elephant, giraffe, zebra, hippo & rhino — ready to paint and display.', 29900, 39900, 'Animals',   '🦁', 6, 8,  '3+', 'Easy',   'Bestseller', 4.8, 124, 50),
('Fairy Castle Kit',      'A dreamy castle with turrets, a drawbridge, and a tiny fairy door.',           44900, 54900, 'Fantasy',   '🏰', 4, 12, '5+', 'Medium', 'New',        4.9, 89,  30),
('Dinosaur World',        'T-Rex, Triceratops, Brachiosaurus, Stegosaurus & Pterodactyl.',               34900, 44900, 'Dinosaurs', '🦕', 5, 10, '4+', 'Easy',   'Top Rated',  4.7, 201, 45),
('Ocean Friends',         'Clownfish, starfish, turtle, whale, crab & seahorse.',                        27900, 34900, 'Ocean',     '🐠', 6, 8,  '3+', 'Easy',   null,         4.6, 67,  60),
('Space Explorer Pack',   'Rocket, astronaut, Saturn, moon & alien — glow-in-dark paint included.',      49900, 59900, 'Space',     '🚀', 5, 14, '6+', 'Hard',   'New',        4.9, 43,  20),
('Farm Animals Starter',  'Cow, pig, sheep & chicken — perfect first kit for tiny hands.',               19900, 24900, 'Animals',   '🐄', 4, 6,  '3+', 'Easy',   null,         4.5, 155, 80),
('Princess & Dragon',     'A princess, her friendly dragon & a magical wishing well.',                   37900, 47900, 'Fantasy',   '🐉', 3, 12, '5+', 'Medium', null,         4.8, 92,  35),
('Vehicle Mania',         'Race car, fire truck, airplane, boat, train & helicopter.',                   32900, 39900, 'Vehicles',  '🚗', 6, 10, '4+', 'Easy',   null,         4.7, 78,  55);

-- Seed reviews
insert into reviews (product_id, name, city, stars, body)
select id, 'Priya S.',  'Chennai',   5, 'My 5-year-old painted the safari set in one afternoon and hasn''t stopped talking about it. The plaster is thick and quality paint holds well.'
from products where name = 'Safari Animals Set';

insert into reviews (product_id, name, city, stars, body)
select id, 'Rahul M.',  'Mumbai',    5, 'Ordered the Space pack for my son''s birthday. The glow-in-dark feature blew his mind! Fast delivery too.'
from products where name = 'Space Explorer Pack';

insert into reviews (product_id, name, city, stars, body)
select id, 'Ananya K.', 'Bangalore', 5, 'The Fairy Castle is gorgeous. My daughter repainted it three times — each version is different and beautiful.'
from products where name = 'Fairy Castle Kit';
