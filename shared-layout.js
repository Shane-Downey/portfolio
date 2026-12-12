const navigationItems = [
	["index.html", "About Me"],
	["learn-more.html", "Learn More"],
	["what-ive-learned.html", "What I've Learned"],
	//["professional-and-industry.html", "Professional &amp; Industry"],
	//["beyond.html", "Beyond the Classroom"],
	//["developement.html", "Development"],
	["where-next.html", "Where Next"],
];

const currentPage = location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("[data-shared-nav]").forEach((navigation) => {
	navigationItems.forEach(([href, label]) => {
		const link = document.createElement("a");
		link.href = href;
		link.innerHTML = label;
		if (href === currentPage) {
			link.setAttribute("aria-current", "page");
		}
		navigation.append(link);
	});
});

document.querySelectorAll("[data-shared-footer]").forEach((footer) => {
	footer.innerHTML = `
		<a class="wordmark" href="index.html"><span class="mark"><img src="images/shane-downey.svg" alt=""></span><span>Shane Downey</span></a>
		<nav class="footer-links" aria-label="External sample links">
			<a href="https://www.linkedin.com/in/shane-downey-software/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
			<a href="https://github.com/Shane-Downey" target="_blank" rel="noopener noreferrer">Github</a>
			<a href="cv.pdf" target="_top" rel="noopener noreferrer">CV PDF</a>
		</nav>
	`;
});

function measureSpaceHeight(space, width) {
	const clone = space.cloneNode(true);
	clone.classList.remove("space--full");
	clone.style.position = "fixed";
	clone.style.left = "-10000px";
	clone.style.top = "0";
	clone.style.visibility = "hidden";
	clone.style.width = `${width}px`;
	clone.style.gridColumn = "auto";
	clone.querySelector(".space-content").style.minHeight = "0";
	document.body.append(clone);
	const height = clone.getBoundingClientRect().height;
	clone.remove();
	return height;
}

function updateSpaceColumns() {
	document.querySelectorAll(".spaces").forEach((container) => {
		const gap = parseFloat(getComputedStyle(container).columnGap) || 0;
		const halfWidth = (container.clientWidth - gap) / 2;
		const spaces = [...container.querySelectorAll(":scope > .space")];
		spaces.forEach((space) => space.classList.remove("space--full"));

		if (halfWidth < 480) return;

		spaces.forEach((space) => {
			const fullHeight = measureSpaceHeight(space, container.clientWidth);
			const halfHeight = measureSpaceHeight(space, halfWidth);
			if (halfHeight > fullHeight + 1) {
				space.classList.add("space--full");
			}
		});
	});
}

window.addEventListener("resize", updateSpaceColumns);
document.fonts.ready.then(updateSpaceColumns);
updateSpaceColumns();