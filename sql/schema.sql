CREATE DATABASE music_player;

USE music_player;

CREATE TABLE songs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    artist VARCHAR(100),
    file_path VARCHAR(255) NOT NULL,
    image_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO songs (title, artist, file_path, image_path) VALUES
('My Heart Will Go On', 'Celine Dion', 'songs/my_heart_will_go_on.mp3', 'images/my_heart_will_go_on.jpg'),
('Calm Down', 'Rema ft Selena Gomez', 'songs/calm_down.mp3', 'images/calm_down.jpg'),
('Saathiyaa', 'Shreya Ghoshal', 'songs/saathiyaa.mp3', 'images/saathiyaa.jpg'),
('Tere Naina', 'Shreya Ghoshal', 'songs/tere_naina.mp3', 'images/tere_naina.jpg'),
('Tum Se Hi', 'Mohit Chauhan', 'songs/tum_se_hi.mp3', 'images/tum_se_hi.jpg');
