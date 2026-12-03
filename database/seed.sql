USE motogear_db;

INSERT INTO categories (id, name, description) VALUES
(1, 'Helmets', 'Full-face, half-face, modular helmets'),
(2, 'Brake Systems', 'Brake pads, brake discs, brake levers'),
(3, 'Tires and Wheels', 'Tires, rims, inner tubes'),
(4, 'Lighting', 'Headlights, signal lights, LED lights'),
(5, 'Motorcycle Accessories', 'Mirrors, grips, phone holders'),
(6, 'Engine Parts', 'Spark plugs, filters, engine components');

INSERT INTO products
  (category_id, name, description, price, stock, is_featured)
VALUES
(1, 'Full-Face Helmet', 'Full-face helmet with clear visor', 2850.00, 12, TRUE),
(2, 'Front Brake Pads', 'Replacement front brake pad set', 320.00, 40, TRUE),
(3, 'Tubeless Tire 90/80-17', 'Street tire for 17-inch wheels', 1450.00, 8, TRUE),
(4, 'LED Headlight Bulb', 'White LED headlight bulb', 480.00, 3, TRUE),
(5, 'Phone Holder', 'Handlebar-mounted phone holder', 250.00, 25, FALSE),
(6, 'Spark Plug', 'Standard replacement spark plug', 150.00, 0, FALSE);
