DELETE FROM item;
INSERT INTO item (name, description, price, image_url, available, vendor_id) VALUES

-- Pizza (better image)
('Pizza Margherita', 'Classic cheese pizza', 250, 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800', true, 1),
('Farmhouse Pizza', 'Loaded with veggies', 300, 'https://images.unsplash.com/photo-1548365328-9f547fb0953d?w=800', true, 1),

-- Burgers
('Veg Burger', 'Crispy veg patty burger', 120, 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800', true, 1),
('Cheese Burger', 'Cheesy delight burger', 150, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800', true, 1),

-- Pasta
('White Sauce Pasta', 'Creamy pasta', 200, 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=800', true, 1),
('Red Sauce Pasta', 'Tangy tomato pasta', 180, 'https://images.unsplash.com/photo-1521389508051-d7ffb5dc8b1c?w=800', true, 1),

-- Popular Items (from your UI)
('', 'With vegetables', 220, 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=800', true, 1),
('Ravioli Stuffed', 'With pesto sauce', 240, 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800', true, 1),

-- Indian Food
('Paneer Butter Masala', 'Creamy paneer curry', 260, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800', true, 1),
('Veg Biryani', 'Aromatic rice dish', 220, 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800', true, 1),

-- Snacks
('French Fries', 'Crispy fries', 90, 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800', true, 1),
('Sandwich', 'Grilled veg sandwich', 110, 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=800', true, 1),

-- Drinks
('Cold Coffee', 'Chilled coffee', 80, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800', true, 1),
('Mojito', 'Refreshing mint drink', 70, 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800', true, 1),

-- Desserts
('Chocolate Cake', 'Rich chocolate cake', 150, 'https://images.unsplash.com/photo-1601972599720-36938d4ecd31?w=800', true, 1),
('Ice Cream', 'Vanilla ice cream', 100, 'https://images.unsplash.com/photo-1497032205916-ac775f0649ae?w=800', true, 1);