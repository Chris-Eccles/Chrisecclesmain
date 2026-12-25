// Binary starter: flip the bits to make the target number.
(function () {
  var row = document.getElementById("bits"), out = document.getElementById("sum"),
      target = document.getElementById("target"), again = document.getElementById("again");
  if (!row) return;
  var goal = 77, buttons = [];
  [128, 64, 32, 16, 8, 4, 2, 1].forEach(function (v) {
    var cell = document.createElement("div"), b = document.createElement("button");
    cell.append(String(v), b);
    b.type = "button"; b.textContent = "0"; b.dataset.v = v;
    b.setAttribute("aria-label", v + "s bit"); b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () {
      var on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on); b.textContent = on ? "1" : "0"; show();
    });
    buttons.push(b); row.append(cell);
  });
  function show() {
    var on = buttons.filter(function (b) { return b.textContent === "1"; }).map(function (b) { return +b.dataset.v; });
    var total = on.reduce(function (a, b) { return a + b; }, 0);
    var working = on.length > 1 ? on.join(" + ") + " = " + total : String(total);
    out.textContent = total === goal ? working + ". Correct!" : working;
  }
  again.addEventListener("click", function () {
    var next; do { next = 1 + Math.floor(Math.random() * 255); } while (next === goal);
    goal = next; target.textContent = goal;
    buttons.forEach(function (b) { b.textContent = "0"; b.setAttribute("aria-pressed", "false"); });
    show();
  });
  document.getElementById("starter").hidden = false;
  show();
})();
