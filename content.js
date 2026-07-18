// --- DOM Cleanup for Lazy Loaded Articles ---
function removeUnwantedArticles() {
	const articles = document.querySelectorAll("article");
	articles.forEach((article) => {
		if (!article.classList.contains("Card_post__S2J45")) {
			// Hide the element instead of removing it to prevent breaking React's Virtual DOM
			article.style.display = "none";
		}
	});

	// Specifically hide the "Daily.dev for Business" and "Plus" promotional cards/links
	const promoLinks = document.querySelectorAll(
		'a[href*="r.daily.dev/business"], a[href*="/plus"]',
	);
	promoLinks.forEach((link) => {
		// Hide the wrapping article card if it exists in the feed, otherwise hide the button/link itself
		const container = link.closest("article") || link;
		container.style.display = "none";
	});

	// Hide specific buttons or links based on their text (e.g., "Ads dashboard")
	// We check buttons, links, and list items, since the text might be nested inside a span
	const interactiveElements = document.querySelectorAll(
		'button, a, div[role="button"], li',
	);
	interactiveElements.forEach((el) => {
		if (
			el.textContent &&
			el.textContent.toLowerCase().includes("ads dashboard")
		) {
			el.style.display = "none";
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
