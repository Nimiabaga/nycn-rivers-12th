document.getElementById('postBtn').addEventListener('click', () => {
    const photoInput = document.getElementById('photo');
    const message = document.getElementById('message').value.trim();
    const postsContainer = document.getElementById('posts');

    if (!photoInput.files[0] || !message) {
        alert('Please add a photo and a message.');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        const post = document.createElement('div');
        post.classList.add('post-card');
        post.innerHTML = `<img src="${e.target.result}" alt="photo"><p>${message}</p>`;
        postsContainer.prepend(post);
    };
    reader.readAsDataURL(photoInput.files[0]);

    // Clear input
    document.getElementById('message').value = '';
    photoInput.value = '';
});
