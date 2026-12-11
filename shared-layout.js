const navigationItems = [
	["index.html", "About Me"],
	["learn-more.html", "Learn More"],
	["what-ive-learned.html", "What I've Learned"],
	["professional-and-industry.html", "Professional &amp; Industry"],
	["beyond.html", "Beyond the Classroom"],
	["developement.html", "Development"],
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
		<a class="wordmark" href="index.html"><span class="mark"><img src="shane-downey.svg" alt=""></span><span>Shane Downey</span></a>
		<nav class="footer-links" aria-label="External sample links">
			<a href="https://www.linkedin.com/in/shane-downey-software/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
			<a href="https://github.com/Shane-Downey" target="_blank" rel="noopener noreferrer">Github</a>
			<a href="cv.pdf" target="_blank" rel="noopener noreferrer">CV PDF</a>
		</nav>
	`;
});