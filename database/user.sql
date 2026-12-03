-- The app gets its own account with only the permissions it needs.
CREATE USER 'motogear_app'@'localhost' IDENTIFIED BY 'change_this_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON motogear_db.* TO 'motogear_app'@'localhost';
