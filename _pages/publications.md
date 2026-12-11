---
layout: default
title: "Publications"
permalink: /publications/
author_profile: true
---
<div class="main-content" markdown="1">
<h1 style="margin-bottom: 2em;">Scientific Production</h1>
<!-- <div id="hbi-plugin-wordcloud"></div> -->
<div id="hal-bibliography-integrator"></div>
<div id="hbi-plugin-charts"></div>
</div>

<div class="main-submenu" id="publications-submenu">
</div>

<script type="module">
import { hbi_helpers as hal_helpers } from "{{ '/assets/js/assets/hal-bibliography-integrator/hbi_common.js' | relative_url }}";
document.addEventListener("hbiMainDone", () => {
    const div = document.getElementById('hal-bibliography-integrator');
    const menu = document.getElementById('publications-submenu');
    const ul = document.createElement('ul');
    if (div) {
        const children = [...div.children];

        for (const child of children) {
            if (child.id?.startsWith('hbi-')) {
                const remaining = child.id.substring('hbi-'.length);
                console.log(`Full ID: ${child.id}, Remaining: ${remaining}`);

                if (remaining in hal_helpers) {
                    console.log(`ID: ${child.id} → Key: ${remaining} → Value:`, hal_helpers[remaining]);

                    const item = hal_helpers[remaining];

                    // Create the <li>
                    const li = document.createElement('li');

                    // Create the <a>
                    const a = document.createElement('a');
                    a.href = `#${child.id}`;

                    // Create the <i>
                    const icon = document.createElement('i');
                    icon.classList.add('hbi-icon', 'fa-solid', item.icon);

                    // Create the <span>
                    const span = document.createElement('span');
                    span.textContent = item.title_en;

                    // Append <i> and <span> to <a>
                    a.appendChild(icon);
                    a.appendChild(span);

                    // Append <a> to <li>
                    li.appendChild(a);

                    // Append <li> to <ul>
                    ul.appendChild(li);
                } else {
                    console.log(`ID: ${child.id} → Key: ${remaining} → Not found in hal_helpers`);
                }
            }
        }

        if (document.getElementById('hal-wordcloud-integrator')) {
            // Create the <li>
            const li = document.createElement('li');

            // Create the <a>
            const a = document.createElement('a');
            a.href = `#hal-wordcloud-integrator`;

            // Create the <i>
            const icon = document.createElement('i');
            icon.classList.add('hal-icon', 'fa-solid', 'fa-tags');

            // Create the <span>
            const span = document.createElement('span');
            span.textContent = "Keywords";

            // Append <i> and <span> to <a>
            a.appendChild(icon);
            a.appendChild(span);

            // Append <a> to <li>
            li.appendChild(a);
            ul.prepend(li);
        }

        menu.appendChild(ul);
    } else {
        console.log('Div not found!');
    }
});
</script>