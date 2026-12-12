document.querySelectorAll("[data-photo-gallery]").forEach((galleryRoot) => {
	const imageContainer = galleryRoot.querySelector("[data-photo-gallery-images]");
	const nextButton = galleryRoot.querySelector("[data-photo-gallery-next]");
	if (!imageContainer || !nextButton) return;

	const images = [...imageContainer.querySelectorAll("img")];
	if (!images.length) {
		nextButton.disabled = true;
		return;
	}

	const photos = images.map((image) => ({
		src: image.getAttribute("src"),
		alt: image.alt,
	}));
	const requestedCount = Number.parseInt(galleryRoot.dataset.visibleCount, 10);
	const visibleCount = Number.isInteger(requestedCount) && requestedCount > 0
		? Math.min(requestedCount, photos.length)
		: photos.length;
	let firstPhoto = 0;

	images.forEach((image, index) => {
		image.hidden = index >= visibleCount;
	});

	nextButton.addEventListener("click", () => {
		firstPhoto = (firstPhoto + 1) % photos.length;
		images.slice(0, visibleCount).forEach((image, index) => {
			const photo = photos[(firstPhoto + index) % photos.length];
			image.src = photo.src;
			image.alt = photo.alt;
		});
	});
});