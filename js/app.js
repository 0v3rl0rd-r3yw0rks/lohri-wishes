(function () {
  const start = document.querySelector("#start");
  const reveal = document.querySelector("#reveal");
  const wish = document.querySelector("#wish");
  const form = document.querySelector("#wish-form");
  const nameInput = document.querySelector("#name");
  const recipient = document.querySelector("#recipient-name");
  const bonfire = document.querySelector("#bonfire");
  const whatsapp = document.querySelector("#whatsapp");
  const copyButton = document.querySelector("#copy");
  const again = document.querySelector("#again");
  const status = document.querySelector("#status");

  function show(screen) {
    [start, reveal, wish].forEach((item) => item.classList.remove("active"));
    screen.classList.add("active");
  }

  function cleanName(value) {
    return value.replace(/[<>&"]/g, "").trim().slice(0, 30);
  }

  function shareUrl(name) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "name=" + encodeURIComponent(name);
    return url.toString();
  }

  function setRecipient(name) {
    recipient.textContent = name;
    const url = shareUrl(name);
    whatsapp.href = "https://wa.me/?text=" + encodeURIComponent(
      "Lohri diyan Lakh Lakh Vadhaiyaan, " + name + "! Open your wish: " + url
    );
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = cleanName(nameInput.value);
    if (!name) {
      nameInput.focus();
      return;
    }
    setRecipient(name);
    show(reveal);
  });

  bonfire.addEventListener("click", () => show(wish));

  copyButton.addEventListener("click", async () => {
    const name = recipient.textContent;
    try {
      await navigator.clipboard.writeText(shareUrl(name));
      status.textContent = "Link copied!";
    } catch (_) {
      status.textContent = shareUrl(name);
    }
  });

  again.addEventListener("click", () => {
    nameInput.value = "";
    status.textContent = "";
    show(start);
    nameInput.focus();
  });

  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const sharedName = cleanName(hashParams.get("name") || "");
  if (sharedName) {
    setRecipient(sharedName);
    show(wish);
  }

  const canvas = document.querySelector("#sky");
  const context = canvas.getContext("2d");
  let dots = [];

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    dots = Array.from({ length: Math.min(30, Math.floor(innerWidth / 18)) }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.2 + .3,
      a: Math.random() * .35 + .08
    }));
  }

  function draw() {
    context.clearRect(0, 0, innerWidth, innerHeight);
    dots.forEach((dot) => {
      context.beginPath();
      context.fillStyle = "rgba(191, 129, 50," + dot.a + ")";
      context.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
      context.fill();
    });
  }

  resize();
  draw();
  window.addEventListener("resize", () => { resize(); draw(); });
})();
