
const form = document.querySelector('.rating-form');

if (form) {
    form.addEventListener('submit', function (event) {

        event.preventDefault();

        const selectedRating = document.querySelector(
            'input[name="rating"]:checked'
        );

        if (!selectedRating) {
            alert('Please select a rating!');
            return;
        }

        window.location.href = `./thank-you.html?rating=${selectedRating.value}`;

    });
}


const ratingElement = document.querySelector('.selected-rating');

if (ratingElement) {

    const params = new URLSearchParams(window.location.search);

    const rating = params.get('rating');

    if (rating) {
        ratingElement.textContent = rating;
    }

}
