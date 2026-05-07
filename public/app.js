const form = document.querySelector("#contentForm");
const output = document.querySelector("#output");
const statusBox = document.querySelector("#status");
const outputTitle = document.querySelector("#outputTitle");
const copyButton = document.querySelector("#copyButton");
const submitButton = form.querySelector("button[type='submit']");

const escapeHtml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const markdownToHtml = (text) => {
  const lines = escapeHtml(text).split("\n");
  const html = [];
  let listItems = [];
  let paragraph = [];

  const flushList = () => {
    if (listItems.length) {
      html.push(`<ul>${listItems.map((item) => `<li>${item}</li>`).join("")}</ul>`);
      listItems = [];
    }
  };

  const flushParagraph = () => {
    if (paragraph.length) {
      html.push(`<p>${paragraph.join("<br>")}</p>`);
      paragraph = [];
    }
  };

  lines.forEach((line) => {
    if (!line.trim()) {
      flushList();
      flushParagraph();
      return;
    }

    if (line.startsWith("### ")) {
      flushList();
      flushParagraph();
      html.push(`<h3>${line.slice(4)}</h3>`);
      return;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      listItems.push(line.slice(2));
      return;
    }

    flushList();
    paragraph.push(line);
  });

  flushList();
  flushParagraph();
  return html.join("");
};

const collectFormData = () => {
  const data = new FormData(form);
  return Object.fromEntries(data.entries());
};

const setLoading = (isLoading) => {
  submitButton.disabled = isLoading;
  submitButton.textContent = isLoading ? "Generating..." : "Generate content";
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = collectFormData();

  setLoading(true);
  statusBox.textContent = "Building your content strategy and draft...";
  outputTitle.textContent = `${payload.format} draft`;

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Could not generate content.");
    }

    statusBox.textContent = result.demo
      ? "Demo content shown. Add OPENAI_API_KEY in Netlify to enable live AI generation."
      : "Generated with your selected strategy inputs.";

    output.dataset.raw = result.content;
    output.innerHTML = markdownToHtml(result.content);
  } catch (error) {
    statusBox.textContent = error.message;
  } finally {
    setLoading(false);
  }
});

copyButton.addEventListener("click", async () => {
  const text = output.dataset.raw || output.innerText;
  await navigator.clipboard.writeText(text.trim());
  copyButton.textContent = "Copied";
  window.setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1400);
});
