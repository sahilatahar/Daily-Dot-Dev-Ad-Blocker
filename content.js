// --- DOM Cleanup for Lazy Loaded Articles ---
function removeUnwantedArticles() {
	const articles = document.querySelectorAll("article");
	articles.forEach((article) => {
		if (!article.classList.contains("Card_post__S2J45")) {
			// Hide the element instead of removing it to prevent breaking React's Virtual DOM
			article.style.display = "none";
		}
	});
}

// We need to wait for the DOM to be ready before running the DOM cleanup
document.addEventListener("DOMContentLoaded", () => {
	removeUnwantedArticles();

	const observer = new MutationObserver((mutations) => {
		let shouldClean = false;
		for (const mutation of mutations) {
			if (mutation.addedNodes.length > 0) {
				shouldClean = true;
				break;
			}
		}
		if (shouldClean) {
			removeUnwantedArticles();
		}
	});

	observer.observe(document.body, {
		childList: true,
		subtree: true,
	});
});
