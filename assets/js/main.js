document.addEventListener("DOMContentLoaded", function () {
  var socialLink = document.getElementById("list-social-links");
  var menuLink = document.getElementById("menu-list");
	const buttonFollow = document.getElementById("button-follow");

	if (buttonFollow) {
	  buttonFollow.addEventListener("click", function () {
		if (
		  socialLink.style.display === "none" ||
		  window.getComputedStyle(socialLink, null).display === "none"
		) {
		  socialLink.style.display = "block";
		} else {
		  socialLink.style.display = "none";
		}
	  });
	}
  document.getElementById("button-menu").addEventListener("click", function() {
    if ((menuLink.style.display === "none") || (window.getComputedStyle(menuLink, null).display === "none")) {
      menuLink.style.display = "block";
    } else {
      menuLink.style.display = "none";
    }
  });

  menuLink.addEventListener("click", function() {
    if (menuLink.style.display === "block") {
      menuLink.style.display = "none";
    }
  })

  window.addEventListener("resize", function () {
    socialLink.style = "";
    menuLink.style   = "";
  });

});

// Right sidebar: table of contents built from the page headings, with scroll tracking
document.addEventListener("DOMContentLoaded", function () {
	const toc = document.getElementById("page-toc");
	const main = document.getElementById("home");
	if (!toc || !main) return;

	const slug = (text) => text.toLowerCase().trim().replace(/[^\w]+/g, "-").replace(/^-+|-+$/g, "");
	const used = new Set(Array.from(document.querySelectorAll("[id]")).map((el) => el.id));
	const headings = Array.from(main.querySelectorAll("h1, h2")).filter((h) => h.textContent.trim() !== "" && !h.closest("#hbi-plugin-charts"));
	if (headings.length < 2) return;

	const title = document.createElement("div");
	title.className = "toc__title";
	title.textContent = "On this page";
	const list = document.createElement("ul");

	headings.forEach(function (h) {
		if (!h.id) {
			let id = slug(h.textContent) || "section", n = 2, base = id;
			while (used.has(id)) id = base + "-" + n++;
			used.add(id);
			h.id = id;
		}
		const li = document.createElement("li");
		if (h.tagName === "H2") li.className = "toc__sub";
		const a = document.createElement("a");
		a.href = "#" + h.id;
		a.textContent = h.textContent.trim();
		li.appendChild(a);
		list.appendChild(li);
	});
	toc.appendChild(title);
	toc.appendChild(list);

	// highlight the section currently at the top of the viewport
	const links = Array.from(list.querySelectorAll("a"));
	function track() {
		let current = 0;
		headings.forEach(function (h, i) {
			if (h.getBoundingClientRect().top <= 100) current = i;
		});
		links.forEach((a, i) => a.classList.toggle("active", i === current));
	}
	window.addEventListener("scroll", track, { passive: true });
	track();
});
