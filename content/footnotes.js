const footnoteReferences = document.querySelectorAll('fn');
const footnotes = document.querySelector("#footnotes")

for(var i = 0; i < footnoteReferences.length; i++){
    const fn = footnoteReferences[i];

    // Strip whitespace
    const prev = fn.previousSibling;
    if (prev && prev.nodeType === Node.TEXT_NODE) {
        prev.textContent = prev.textContent.replace(/\s+$/, "");
    }

    // Create anchor
    const a = document.createElement("a");
    
    // Wrap footnote reference in anchor
    fn.before(a);
    a.append(fn);

    // Set ID and reference of anchor
    a.id = "fnr-" + i;
    a.href = "#fn-" + i;

    // Create a new footnote and second anchor
    const li = document.createElement("li");
    const a2 = document.createElement("a");

    // Append the footnote and add the anchor
    footnotes.append(li);
    li.append(a2);
    li.id = "fn-" + i;

    // Append passage
    const passage = fn.getAttribute("passage");
    if(passage != null){
        li.dataset.passage = passage;
    }

    // Set ID, reference, and content of anchor
    a2.textContent = i + " ";
    a2.href = "#fnr-" + i;

    // Set the content of the footnote
    while (fn.firstChild) li.appendChild(fn.firstChild);
}

// Passages
const passages = footnotes.parentElement.getAttribute("passages");
if(passages != null){
    // Fetch passages
    fetch(passages).then(response => response.text()).then(text => {
        const data = new DOMParser().parseFromString(text, "text/html")

        // Add to footnotes
        const passageFootnotes = footnotes.querySelectorAll("li[data-passage]");
        for(var i = 0; i < passageFootnotes.length; i++){
            const li = passageFootnotes[i];
            const passage = data.getElementById(li.dataset.passage);
            if(passage != null){
                li.append(passage.cloneNode(true));
                li.tabIndex = 0;

                // Close on a second click, on the note or its passage
                li.addEventListener("mousedown", event => {
                    if(document.activeElement === li){
                        event.preventDefault();
                        li.blur();
                    }
                });
            }
        }
    });
}