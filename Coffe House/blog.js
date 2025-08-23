document.addEventListener('DOMContentLoaded', function() {
    const blogPosts = document.querySelectorAll('.blog-post');
    const searchInput = document.querySelector('.search-input');
    const categoryFilters = document.querySelectorAll('.category-filter');
    const tagFilters = document.querySelectorAll('.tag-filter');

    function filterPosts() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategories = Array.from(categoryFilters)
            .filter(filter => filter.checked)
            .map(filter => filter.value);
        const selectedTags = Array.from(tagFilters)
            .filter(filter => filter.checked)
            .map(filter => filter.value);

        blogPosts.forEach(post => {
            const title = post.querySelector('h2').textContent.toLowerCase();
            const content = post.querySelector('p').textContent.toLowerCase();
            const categories = post.dataset.categories ? post.dataset.categories.split(',') : [];
            const tags = post.dataset.tags ? post.dataset.tags.split(',') : [];

            const matchesSearch = title.includes(searchTerm) || content.includes(searchTerm);
            const matchesCategories = selectedCategories.length === 0 || 
                selectedCategories.some(category => categories.includes(category));
            const matchesTags = selectedTags.length === 0 || 
                selectedTags.some(tag => tags.includes(tag));

            if (matchesSearch && matchesCategories && matchesTags) {
                post.style.display = 'block';
                post.classList.add('animate');
            } else {
                post.style.display = 'none';
                post.classList.remove('animate');
            }
        });
    }
    searchInput.addEventListener('input', filterPosts);
    categoryFilters.forEach(filter => filter.addEventListener('change', filterPosts));
    tagFilters.forEach(filter => filter.addEventListener('change', filterPosts));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    blogPosts.forEach(post => observer.observe(post));
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    filterPosts();
}); 