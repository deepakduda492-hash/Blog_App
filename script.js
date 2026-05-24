const STORAGE_KEY = 'blogPosts';
const postForm = document.getElementById('post-form');
const postTitle = document.getElementById('post-title');
const postContent = document.getElementById('post-content');
const postsList = document.getElementById('posts-list');
const postCount = document.getElementById('post-count');
const statusMessage = document.getElementById('status-message');

function getPosts() {
    const items = localStorage.getItem(STORAGE_KEY);
    return items ? JSON.parse(items) : [];
}

function savePosts(posts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function createPostCard(post) {
    const wrapper = document.createElement('div');
    wrapper.className = 'card';
    wrapper.innerHTML = `
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-2">
                <div>
                    <h5 class="card-title mb-1">${escapeHtml(post.title)}</h5>
                    <p class="text-muted small mb-0">${post.createdAt}</p>
                </div>
                <button class="btn btn-sm btn-outline-danger delete-post" data-id="${post.id}">Delete</button>
            </div>
            <p class="card-text">${escapeHtml(post.content)}</p>
        </div>
    `;
    return wrapper;
}

function renderPosts() {
    const posts = getPosts();
    postsList.innerHTML = '';
    postCount.textContent = posts.length;

    if (posts.length === 0) {
        postsList.innerHTML = '<p class="text-muted">No posts yet. Add one using the form above.</p>';
        return;
    }

    posts
        .slice()
        .reverse()
        .forEach(post => {
            const card = createPostCard(post);
            postsList.appendChild(card);
        });
}

function addPost(title, content) {
    const posts = getPosts();
    const newPost = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date().toLocaleString()
    };
    posts.push(newPost);
    savePosts(posts);
    renderPosts();
    showStatus('Post saved successfully.');
}

function deletePost(id) {
    const posts = getPosts().filter(post => post.id !== id);
    savePosts(posts);
    renderPosts();
    showStatus('Post deleted.');
}

function showStatus(message) {
    statusMessage.textContent = message;
    setTimeout(() => {
        if (statusMessage.textContent === message) {
            statusMessage.textContent = '';
        }
    }, 2000);
}

function escapeHtml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

postForm.addEventListener('submit', event => {
    event.preventDefault();
    const title = postTitle.value;
    const content = postContent.value;

    if (!title.trim() || !content.trim()) {
        showStatus('Please fill in both title and content.');
        return;
    }

    addPost(title, content);
    postForm.reset();
    postTitle.focus();
});

postsList.addEventListener('click', event => {
    const target = event.target;
    if (target.classList.contains('delete-post')) {
        const id = target.getAttribute('data-id');
        deletePost(id);
    }
});

renderPosts();
