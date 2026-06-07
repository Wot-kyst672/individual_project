function countPhotos() {
    let photos = document.querySelectorAll('.card-image');
    let counter = document.getElementById('image-counter');
    counter.textContent = photos.length;
    console.log('Найдено фотографий:', photos.length);
}

// Функция для работы с лайками
function setupLikes() {
    let likeButtons = document.querySelectorAll('.like-btn');
    let totalLikesElement = document.getElementById('total-likes');
    let totalLikes = 0;
    
    // Для каждой кнопки лайка
    likeButtons.forEach(function(button) {
        // При клике на кнопку
        button.addEventListener('click', function() {
            let likesSpan = this.querySelector('.like-count');
            let currentLikes = parseInt(likesSpan.textContent);
            let hearth = this.querySelector(".fa-solid fa-heart")
            
            if (this.classList.contains('liked')) {
                // Убираем лайк
                currentLikes--;
                totalLikes--;
                this.classList.remove('liked');
            } else {
                // Добавляем лайк
                currentLikes++;
                totalLikes++;
                this.classList.add('liked');
            }
            
            // Обновляем счётчики
            likesSpan.textContent = currentLikes;
            totalLikesElement.textContent = totalLikes;
            
            console.log('Лайков всего:', totalLikes);
        });
    });
}

window.addEventListener('load', countPhotos);
window.addEventListener('load', setupLikes)