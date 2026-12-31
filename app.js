(function () {
  var checks = 5;
  var glints = 0;
  var streaks = 0;

  var lines = [
    "Scanned the treetops. Sun on needles. No glint.",
    "Checked the crooked pine. A cone caught the light. Not a glint.",
    "Shadow streak crossed the path. Counted it. Still no glint.",
    "Pine hush again. Logged it as a daytime sound. No glint.",
    "Looked up at the bright gap in the canopy. Only needles."
  ];

  var checkEl = document.getElementById("checkCount");
  var glintEl = document.getElementById("glintCount");
  var streakEl = document.getElementById("streakCount");
  var btn = document.getElementById("scanBtn");
  var result = document.getElementById("scanResult");
  var log = document.getElementById("log");

  var tags = ["scan", "shadow", "sound", "scan", "cam"];

  btn.addEventListener("click", function () {
    checks += 1;
    // Roughly one in twenty scans has a shadow streak, and no glints.
    var roll = Math.random();
    var line;
    var tag;
    if (roll < 0.2) {
      streaks += 1;
      line = lines[2];
      tag = "shadow";
    } else {
      line = lines[Math.floor(Math.random() * lines.length)];
      tag = tags[Math.floor(Math.random() * tags.length)];
    }

    checkEl.textContent = checks;
    streakEl.textContent = streaks;

    var li = document.createElement("li");
    li.className = "new";
    var t = document.createElement("span");
    t.className = "tag";
    t.textContent = tag;
    li.appendChild(t);
    li.appendChild(document.createTextNode(" " + line));
    log.insertBefore(li, log.firstChild);

    result.textContent = "Logged check " + checks + ". Glints so far: " + glints + ".";
  });
})();
