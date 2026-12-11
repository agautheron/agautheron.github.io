const sun_icon = document.getElementById("darkmode-sun-icon");
const moon_icon = document.getElementById("darkmode-moon-icon");

const html = document.getElementsByTagName('html')[0].classList

function isDark() {
	const DARK_MODE_QUERY = '(prefers-color-scheme: dark)'
	return window.matchMedia && window.matchMedia(DARK_MODE_QUERY).matches
}

var theme;

document.addEventListener("DOMContentLoaded", function () {
	if (isDark()) {
		moon_icon.classList.remove("hidden");
		theme = "dark";
	} else {
		sun_icon.classList.remove("hidden");
		theme = "light";
	};
});

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ({ matches }) => {
	if (matches) {
		//console.log("change to dark mode!");
		theme = "dark";
		moon_icon.classList.remove("hidden");
		sun_icon.classList.add("hidden");
		document.documentElement.setAttribute("data-theme", "dark");
	} else {
		//console.log("change to light mode!");
		theme = "light";
		moon_icon.classList.add("hidden");
		sun_icon.classList.remove("hidden");
		document.documentElement.setAttribute("data-theme", "light");
	}
})

function modeSwitcher() {
	if (theme === "dark") {
		// pass from darkmode to lightmode
		theme = "light";
		moon_icon.classList.add("hidden");
		sun_icon.classList.remove("hidden");
		document.documentElement.setAttribute("data-theme", "light");
	} else {
		theme = "dark";
		moon_icon.classList.remove("hidden");
		sun_icon.classList.add("hidden");
		document.documentElement.setAttribute("data-theme", "dark");
	};
};

var systemInitiatedDark = window.matchMedia("(prefers-color-scheme: dark)");
//let theme = sessionStorage.getItem('theme');

/*
if (systemInitiatedDark.matches) {
	document.getElementById("theme-toggle").innerHTML = "Light Mode";
} else {
	document.getElementById("theme-toggle").innerHTML = "Dark Mode";
}

function prefersColorTest(systemInitiatedDark) {
  if (systemInitiatedDark.matches) {
		document.documentElement.setAttribute('data-theme', 'dark');		
		  document.getElementById("theme-toggle").innerHTML = "Light Mode";
		  sessionStorage.setItem('theme', '');
  } else {
		document.documentElement.setAttribute('data-theme', 'light');
	document.getElementById("theme-toggle").innerHTML = "Dark Mode";
	sessionStorage.setItem('theme', '');
  }
}
systemInitiatedDark.addListener(prefersColorTest);


function modeSwitcher() {
	let theme = sessionStorage.getItem('theme');
	if (theme === "dark") {
		document.documentElement.setAttribute('data-theme', 'light');
		sessionStorage.setItem('theme', 'light');
		document.getElementById("theme-toggle").innerHTML = "Dark Mode";
	}	else if (theme === "light") {
		document.documentElement.setAttribute('data-theme', 'dark');
		sessionStorage.setItem('theme', 'dark');
		document.getElementById("theme-toggle").innerHTML = "Light Mode";
	} else if (systemInitiatedDark.matches) {	
		document.documentElement.setAttribute('data-theme', 'light');
		sessionStorage.setItem('theme', 'light');
		document.getElementById("theme-toggle").innerHTML = "Dark Mode";
	} else {
		document.documentElement.setAttribute('data-theme', 'dark');
		sessionStorage.setItem('theme', 'dark');
		document.getElementById("theme-toggle").innerHTML = "Light Mode";
	}
}

if (theme === "dark") {
	document.documentElement.setAttribute('data-theme', 'dark');
	sessionStorage.setItem('theme', 'dark');
	document.getElementById("theme-toggle").innerHTML = "Light Mode";
} else if (theme === "light") {
	document.documentElement.setAttribute('data-theme', 'light');
	sessionStorage.setItem('theme', 'light');
	document.getElementById("theme-toggle").innerHTML = "Dark Mode";
}
*/

// Keep Chart.js (HBI charts plugin) in sync with the theme
function applyChartTheme() {
	if (typeof Chart === "undefined") return;
	// same color as the "Citations per year" section title
	const title = Array.from(document.querySelectorAll(".hbi-charts-section-title")).find(function (el) {
		return el.textContent.trim() === "Citations per year";
	});
	// the title is not in the page yet: nothing to copy, the observer below calls us again
	if (!title) return;
	const text = getComputedStyle(title).color;
	Chart.defaults.color = text;
	Chart.defaults.plugins.legend.labels.color = text;
	// HTML legends and metric cards drawn by the plugin
	document.querySelectorAll("#hbi-plugin-charts .hbi-charts-legend-item, #hbi-plugin-charts .hbi-charts-card-title, #hbi-plugin-charts .hbi-charts-metric-label, #hbi-plugin-charts .hbi-charts-metric-sub").forEach(function (el) {
		el.style.color = text;
	});
	Object.values(Chart.instances).forEach(function (chart) {
		// edit the plain config object: chart.options is a read-through proxy
		const options = chart.config.options = chart.config.options || {};
		Object.keys(options.scales || {}).forEach(function (key) {
			const scale = options.scales[key];
			scale.ticks = Object.assign(scale.ticks || {}, { color: text });
			if (scale.title) scale.title.color = text;
			// axis line and tick marks
			scale.border = Object.assign(scale.border || {}, { color: text });
			scale.grid = Object.assign(scale.grid || {}, { tickColor: text });
		});
		options.plugins = options.plugins || {};
		options.plugins.legend = options.plugins.legend || {};
		options.plugins.legend.labels = Object.assign(options.plugins.legend.labels || {}, { color: text });
		chart.data.datasets.forEach(function (dataset) {
			if (dataset.type === "line") {
				dataset.borderColor = text;
				dataset.backgroundColor = text;
				dataset.pointBackgroundColor = text;
			}
		});
		chart.update();
	});
}

document.addEventListener("DOMContentLoaded", applyChartTheme);
document.addEventListener("hbiMainDone", applyChartTheme);
new MutationObserver(applyChartTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyChartTheme);

// The charts are built asynchronously: theme them as soon as the citations section is in the page
const chartsReadyObserver = new MutationObserver(function () {
	const done = Array.from(document.querySelectorAll(".hbi-charts-section-title")).some(function (el) {
		return el.textContent.trim() === "Citations per year";
	});
	if (done && Object.keys(Chart.instances).length) {
		applyChartTheme();
		chartsReadyObserver.disconnect();
	}
});
document.addEventListener("DOMContentLoaded", function () {
	chartsReadyObserver.observe(document.body, { childList: true, subtree: true });
});
