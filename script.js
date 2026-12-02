// Show a simple confirmation when the demo forms are submitted.
document.querySelectorAll('.demo-form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (form.checkValidity()) {
            alert('Form submitted successfully!');
            form.reset();
        } else {
            form.reportValidity();
        }
    });
});

// Search and filter books on the gallery page.
const bookSearch = document.querySelector('#bookSearch');
const bookCategory = document.querySelector('#bookCategory');
const bookCards = document.querySelectorAll('.gallery-grid figure[data-category]');
const bookResultCount = document.querySelector('#bookResultCount');
const noBooksFound = document.querySelector('#noBooksFound');

function updateBookResults() {
    if (!bookSearch || !bookCategory || !bookResultCount) return;

    const searchText = bookSearch.value.trim().toLowerCase();
    const selectedCategory = bookCategory.value;
    let visibleCount = 0;

    bookCards.forEach(function (card) {
        const imageAlt = card.querySelector('img')?.alt || '';
        const searchableText = `${card.textContent} ${imageAlt}`.toLowerCase();
        const matchesSearch = searchableText.includes(searchText);
        const matchesCategory = selectedCategory === 'all' || card.dataset.category === selectedCategory;
        const isVisible = matchesSearch && matchesCategory;

        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
    });

    bookResultCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'book' : 'books'}`;
    if (noBooksFound) noBooksFound.hidden = visibleCount !== 0;
}

if (bookSearch && bookCategory) {
    bookSearch.addEventListener('input', updateBookResults);
    bookCategory.addEventListener('change', updateBookResults);
}
