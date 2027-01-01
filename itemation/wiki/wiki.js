const inline = (x) => "<code>" + esc(x) + "</code>",
  para = (x) => "<p>" + x + "</p>",
  sec = (h, s) => "<h3>" + h + "</h3>" + s,
  more = (h, s) => "<details><summary>" + h + "</summary>" + s + "</details>",
  jump = (id, label) => '<a href="#wiki/' + id + '">' + label + "</a>",
  model = (k, label) => jump("lab/" + k, label),
  study = (i, label) => jump("lab/" + db.samples[i - 1].id, label),
  table = (labels, rows) =>
    '<div class="wrap"><table><thead><tr>' +
    labels.map((x) => "<th>" + esc(x) + "</th>").join("") +
    "</tr></thead><tbody>" +
    rows
      .map(
        (r) => "<tr>" + r.map((x) => "<td>" + x + "</td>").join("") + "</tr>",
      )
      .join("") +
    "</tbody></table></div>";
const pages = {
  play: () =>
    ol([
      "Join the server and enable the resource pack your server supplies. Wait for it to load.",
      "Select a configured item in the hotbar. The hammer is a good first test. Try it somewhere safe away from blocks and other players.",
      "Try the inputs below one at a time. Wait for the item to settle before comparing the next action.",
    ]) +
    table(
      ["Your control", "Example action"],
      [
        ["Select the slot", "Equip"],
        ["Attack / swing", "Attack"],
        ["Use", "Ability"],
        ["Sneak + use", "Empowered action"],
        ["Swap hands", "Inspect"],
        ["Sneak + swap hands", "Reload, or cycle on configured demo rigs"],
      ],
    ) +
    para(
      "These are the starter hand bindings. Your pack may map them differently. A bound swap can replace normal item swapping. The carrier uses different inputs. In Gatewatch, sneak-swap returns to idle.",
    ) +
    sec(
      "Hands and skin",
      para(
        "With a matching arm reader and compatible item, request your own skin. Turn it off to return to the supplied sleeve.",
      ) +
        code("/itemation skin on") +
        code("/itemation skin off"),
    ) +
    sec(
      "Wear a set",
      para(
        "Put the hat in the head slot. Armour uses head, chest, legs and feet. A separate wing or satchel takes the chest slot. A coat with a built-in mantle keeps them together. Crouch to try a configured reaction.",
      ),
    ) +
    study(1, "Rowan Gate") +
    " " +
    jump("team", "Play with a group"),
  team: () =>
    sec(
      "Carry the parade costume",
      ol([
        "Each player needs a baton and permission to join. Stand within four blocks of the last carrier. Remain visible to each other.",
        "Hold the baton and run /parade start. The leader invites a solo carrier. Replace the example names below.",
        "Join within 30 seconds. Run /parade status to see the team. Toggle /parade view and switch to third person to see the costume.",
      ]) +
        [
          "/parade start",
          "/parade invite Sky",
          "/parade join River",
          "/parade status",
          "/parade view",
          "/parade leave",
        ]
          .map(code)
          .join(""),
    ) +
    para(
      "In this example River leads and Sky joins. Sneak to bow, sneak-use to reload and sneak-swap to bow. The costume uses display entities. The leader counts toward the team limit.",
    ) +
    study(11, "Carrier movement") +
    sec(
      "Companion and furniture",
      para(
        "Use the chick token to toggle its follower. Crouch to trigger the reaction. On a permitted build site, sneak-use the desk on a solid top surface. Use the placed desk to animate it and sneak-use it again to pick it up. These are interactive displays.",
      ),
    ) +
    study(17, "Companion movement") +
    " " +
    study(19, "Desk mechanism"),
  shop: () =>
    para(
      "A shop card is an exchange token. Your server must have the matching product and provider enabled.",
    ) +
    ol([
      "Hold the unopened card in your main hand. Leave enough open slots for the reward.",
      "Run the first command to check the reward. Read the result before continuing.",
      "Run the second command only if you want to consume one card and receive its contents.",
    ]) +
    code("/itemation open") +
    code("/itemation open redeem") +
    note(
      "Redemption consumes one card. If it fails, check the active hand, available space, game mode and pack availability before retrying.",
    ) +
    sec(
      "For server owners",
      para(
        "card-providers defaults to an empty list. Accepted identifiers are mythic, nexo and itemsadder. Enable only the providers you use, install them separately and test one real card. This option does not install a store. /lantern cards tests the Mythic card path. It does not certify every provider.",
      ),
    ) +
    jump("config", "Choose server settings"),
  config: () =>
    para(
      "Build a starter config.yml for a clean test server. The visual preset starts with combat and placement off. Loaded defaults in this plugin version have both on. Change a control to see the YAML update.",
    ) +
    '<div class="tabs">' +
    btn("Visual test", "preset(0)") +
    btn("Plugin defaults", "preset(1)") +
    btn("Fewer displays", "preset(2)") +
    '</div><div id="cfg"></div><div id="yaml"></div>' +
    note(
      "Do not replace a working config with this example. Merge only the desired keys, keep existing routes and restart the staging server. Use hands.yml for the actual rigs.",
    ) +
    jump("hands", "Configure a rig"),
  access: () =>
    para(
      "In chat, include the slash. Replace PLAYER with an exact online name. Angle brackets mark required values and square brackets mark optional values. Leave the brackets out.",
    ) +
    table(
      ["Permission", "Default", "What it controls"],
      [
        [
          "itemation.manage",
          "Operator",
          "Equipment, signals, rig management and Director commands",
        ],
        ["itemation.cards", "Everyone", "Card inspection and redemption"],
        ["itemation.place", "Everyone", "Placement when enabled"],
        [
          "itemation.combat",
          "Everyone",
          "Eligible ability effects when enabled",
        ],
        ["itemation.parade", "Everyone", "Team commands and participation"],
      ],
    ) +
    note(
      "Run /itemation for help. Press Tab to see the actions available to you. Keep the management permission with trusted operators. Players can use /itemation skin for their own arm when the matching reader is installed.",
    ) +
    db.commands
      .map(([c, usage, desc]) =>
        more("/" + c + " · " + desc, code(usage) + para(explain[c] || "")),
      )
      .join("") +
    sec(
      "Test one wearer",
      code("/itemation pulse PLAYER 40") +
        code("/itemation pose PLAYER 5 40") +
        code("/itemation clear PLAYER") +
        para(
          "A 40-tick pulse lasts two seconds at 20 TPS. Pose takes a frame from 0 to 39, then an optional duration of 1 to 1,200 ticks. Clear releases the override.",
        ),
    ) +
    jump("play", "See player controls"),
  release: () =>
    sec(
      "Before the update",
      ol([
        "Back up the world and Itemation folder while the test server is stopped. Save the active client pack order, the plugin build and the pack versions together.",
        "Export to a new destination. Run check.py on that output. Compare IDs and choose a single installation route.",
        "Replace the relevant test volumes as a set. Keep the old versions outside packs. Never edit a compiled ZIP by hand. Its digest must match.",
      ]),
    ) +
    sec(
      "Acceptance checklist",
      [
        "Client has the intended layers and no missing textures.",
        "Startup shows the expected volumes, routes and hand rigs.",
        "All four armour slots fit during crouch, travel and return.",
        "Main hand, real offhand, first person and F5 agree.",
        "Two players start clips at different times. Sneaking affects the correct wearer.",
        "Switch slots during a clip and check that equipment returns.",
        "Verify optional reader, skin fallback and visuals with the target shader preset.",
        "Try a busy scene and compare performance with effects off.",
      ]
        .map(
          (x, i) =>
            '<p><label><input type="checkbox" ' +
            (progress["qa" + i] ? "checked" : "") +
            " onchange=\"progress['qa" +
            i +
            "']=this.checked;save()\"> " +
            x +
            "</label></p>",
        )
        .join(""),
    ) +
    sec(
      "If a check fails",
      para(
        "Stop the test server. Restore the previous matching plugin, configuration and volume set from your backup. Restore the client layers together. Start, verify and rejoin. Save the error log and the exact failed command before editing again.",
      ),
    ),
  help: () =>
    para("Open the symptom closest to what you see.") +
    [
      [
        "The command is missing",
        "Check the plugin startup log, Paper version and permissions. Player commands require the correct player context. Verify the catalogue with /lantern status.",
        "access",
      ],
      [
        "The hand is frozen or says Clip unavailable",
        "Use /itemation hands check PLAYER with the issued item selected. Check the exact clip name, overlay, rig ID and duration. A renamed item needs its own generated resource files.",
        "hands",
      ],
      [
        "The weapon points sideways in F5",
        "Rotate display_grip and check third_person settings. Do not compensate by rotating the first-person sleeve. Test both dominant hands.",
        "hands",
      ],
      [
        "The armour clips or loses its trim",
        "Verify the matching reader, routes and pack priority. Check the helmet pivot and sleeve anchors. Inspect the actual source UVs before touching a generated texture.",
        "wear",
      ],
      [
        "The sleeve shows heads or wrong skin",
        "Try /itemation skin off. Check that this rig supports the arm reader and your matching base resources are enabled. Test a classic and slim profile.",
        "play",
      ],
      [
        "A hat plays idle but never reacts",
        "A texture can animate by itself. A click action requires a registered controller. Check the companion plugin and the wearing slot.",
        "setup",
      ],
      [
        "The exporter rejects my ID or folder",
        "Pick a fresh output folder. Avoid prefixes ws_, ew_, wf_, tp_, pf_ and fw_ for custom clones. Keep the folder name and project ID aligned.",
        "files",
      ],
      [
        "The pack reports a duplicate or digest mismatch",
        "Separate the open route from catalogue volumes. Rebuild from source, keep just one version in packs and use the matching client layer.",
        "release",
      ],
      [
        "The effects appear at the wrong time",
        "Compare the clip duration and score hand_ticks. Check first, release and contact offsets. Restore launch-lead to one tick for a baseline.",
        "effects",
      ],
      [
        "Frame rate drops during a group cast",
        "Test reduced display budgets and viewer ranges on a separate instance. Compare the same scene with sounds and observer poses disabled.",
        "config",
      ],
      [
        "A card, desk or parade fails",
        "Check the player permission and matching volume. Cards need provider setup and inventory space. Placement needs an allowed face. Parade members must be visible and close together.",
        "access",
      ],
    ]
      .map(([h, t, j]) => more(h, para(t) + jump(j, "Open related guide")))
      .join(""),
};
const explain = {
  "itemation open": "Inspect first. Redeem consumes a card.",
  firelight:
    "Preview is for visuals. Cast can apply gameplay effects. Export writes new Director files. Reload refreshes scores and the Mythic connection.",
  lantern:
    "Use list for valid keys and verify to check stacks without issuing them. Wear needs empty equipment slots. Piece takes head, chest, legs or feet.",
  parade: "Hold a baton. Use /parade start to return after leaving.",
  itemation:
    "Target an exact online name or loaded living entity UUID. Pose takes a frame and optionally a duration. Clear releases manual overrides.",
  "itemation skin": "Only affects the caller. Requires a compatible arm reader.",
  "itemation hands":
    "Give needs space. Bind changes the held item, so use a spare. Choose is limited to demo-cycle. Select the issued rig before play or check.",
};
const settings = [
  ["start-clock", true, "Use the actor clock for timed reactions."],
  ["launch-lead", 1, "Lead time in ticks for synchronised starts.", 0, 3],
  ["sneak", true, "Use crouching as a signal."],
  ["audit", false, "Extra signal diagnostics for troubleshooting."],
  [
    "combat",
    true,
    "Allow eligible gameplay effects. Vanilla combat is separate.",
  ],
  [
    "street-placement",
    true,
    "Allow new street displays with placement permission.",
  ],
  ["parade-size", 6, "Carrier limit including the leader.", 2, 6],
  ["firelight.max-displays", 128, "Total Director display budget.", 12, 1024],
  ["firelight.per-actor", 18, "Normal display budget per actor.", 2, 36],
  [
    "firelight.busy-per-actor",
    8,
    "Busy-scene limit. Cannot exceed per-actor.",
    2,
    36,
  ],
  ["firelight.view-distance", 46, "Viewer distance for effects.", 12, 96],
  ["firelight.sounds", true, "Enable effect audio cues."],
  [
    "firelight.adventure-combat",
    false,
    "Allow eligible Director combat in adventure mode.",
  ],
  ["firelight.audience", true, "Send eligible third-person Director poses."],
  ["firelight.audience-range", 28, "Radius for extra observer poses.", 4, 64],
];
let state = {},
  artRoute = "empty",
  provs = [];
function preset(i) {
  state = Object.fromEntries(settings.map((a) => a.slice(0, 2)));
  if (i !== 1)
    Object.assign(state, { combat: false, "street-placement": false });
  if (i === 2)
    Object.assign(state, {
      "firelight.max-displays": 64,
      "firelight.per-actor": 10,
      "firelight.busy-per-actor": 4,
      "firelight.view-distance": 28,
      "firelight.audience-range": 16,
    });
  artRoute = "empty";
  provs = [];
  if ($("cfg")) configUI();
}
preset(0);
function configUI() {
  $("cfg").innerHTML =
    settings
      .map(
        ([k, d, h, min, max], i) =>
          (i === 7 ? "<h3>Firelight</h3>" : "") +
          '<label class="setting"><span><code>' +
          k +
          '</code><br><span class="muted">' +
          h +
          " Default " +
          d +
          '.</span></span><input aria-label="' +
          k +
          '" data-id="' +
          k +
          '" ' +
          (min == null
            ? 'type="checkbox" ' + (state[k] ? "checked" : "")
            : 'type="number" min="' +
              min +
              '" max="' +
              max +
              '" value="' +
              state[k] +
              '"') +
          ' oninput="changeSetting(this)"></label>',
      )
      .join("") +
    '<h3>Equipment routes</h3><select aria-label="Routes" id="routeSelect" onchange="artRoute=this.value;yaml()"><option value="empty">Empty · clean base</option><option value="Open">Open examples</option><option value="Sandbox">Full sandbox</option></select><p>These route presets are specific to the Apricot Post developer kit. Open uses four direct routes. The sandbox supplies coat routes from its volumes. Keep matching fragments together.</p><h3>Shop card providers</h3><div class="row">' +
    ["mythic", "nexo", "itemsadder"]
      .map(
        (x) =>
          '<label><input type="checkbox" ' +
          (provs.includes(x) ? "checked" : "") +
          ' onchange="provider(this)" value="' +
          x +
          '"> ' +
          x +
          "</label>",
      )
      .join("") +
    '</div><p class="muted">demo-cycle stays empty. To build a demonstration deck by hand, list unique rig IDs using the same base material. Sneak-swap then cycles them.</p>';
  $("routeSelect").value = artRoute;
  yaml();
}
function changeSetting(e) {
  state[e.dataset.id] = e.type === "checkbox" ? e.checked : e.valueAsNumber;
  yaml();
}
function provider(e) {
  provs = e.checked ? [...provs, e.value] : provs.filter((x) => x !== e.value);
  yaml();
}
function yaml() {
  let bad = settings.find(
    ([k, d, t, min, max]) =>
      min != null &&
      (!Number.isInteger(state[k]) || state[k] < min || state[k] > max),
  );
  let problem = bad
    ? bad[0] + " needs a whole number from " + bad[3] + " to " + bad[4]
    : state["firelight.busy-per-actor"] > state["firelight.per-actor"]
      ? "Reduce busy-per-actor to the normal per-actor limit or below."
      : "";
  if (problem) {
    $("yaml").innerHTML = '<p class="danger">' + problem + "</p>";
    return;
  }
  let y = ["demo-cycle: []", db.routes[artRoute] || "routes: []"];
  settings.forEach(([k], i) => {
    if (i === 7) y.push("firelight:");
    y.push(k.replace("firelight.", "  ") + ": " + state[k]);
  });
  y.push("card-providers: [" + provs.join(", ") + "]");
  $("yaml").innerHTML =
    "<h3>config.yml preview</h3>" +
    code(y.join("\n")) +
    btn("Download config.yml", "saveConfig()");
}
function saveConfig() {
  let a = document.createElement("a");
  a.download = "config.yml";
  a.href = URL.createObjectURL(
    new Blob([$("yaml").querySelector("code").textContent + "\n"], {
      type: "text/plain",
    }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function calcTicks() {
  let t = $("ticks").valueAsNumber;
  $("seconds").textContent =
    Number.isInteger(t) && t >= 0 && t <= 1200
      ? (t / 20).toFixed(2) + " seconds at 20 TPS"
      : "Choose a whole tick from 0 to 1200.";
}

function $(id) {
  return document.getElementById(id);
}
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const btn = (s, fn) => '<button onclick="' + fn + '">' + s + "</button>",
  code = (s) =>
    '<div class="code"><code>' +
    esc(s) +
    '</code><button onclick="copy(this)">Copy</button></div>',
  note = (s) => "<blockquote>" + s + "</blockquote>",
  check = (s) => "<blockquote><b>Check</b> " + s + "</blockquote>",
  ol = (arr) =>
    "<ol>" + arr.map((s) => "<li>" + s + "</li>").join("") + "</ol>";
let progress = {};
try {
  progress = JSON.parse(localStorage.getItem("itemation-checks") || "{}");
} catch {}
function save() {
  try {
    localStorage.setItem("itemation-checks", JSON.stringify(progress));
  } catch {}
}
async function copy(b) {
  let t = b.previousElementSibling;
  try {
    await navigator.clipboard.writeText(t.textContent);
    b.textContent = "Copied";
    setTimeout(() => (b.textContent = "Copy"), 1400);
  } catch {
    let r = document.createRange();
    r.selectNodeContents(t);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    b.textContent = "Ctrl+C";
  }
}
const topics = [
  ["Start here", "welcome", "Introduction"],
  ["", "setup", "Installation"],
  ["", "build", "Your first item"],
  ["Using Itemation", "play", "Controls & equipment"],
  ["", "team", "Parades & companions"],
  ["", "shop", "Shop cards"],
  ["Creator guide", "lab", "Animation library"],
  ["", "hands", "Weapons & tools"],
  ["", "wear", "Armour & cosmetics"],
  ["", "motion", "Pivots & timing"],
  ["", "effects", "Spells & effects"],
  ["Server guide", "config", "Configuration"],
  ["", "access", "Commands & permissions"],
  ["", "release", "Updates & rollback"],
  ["", "help", "Troubleshooting"],
  ["", "files", "File reference"],
];
const suits = [
    "Firecrest",
    "Ivory Hart",
    "Twin Rivers",
    "Jewelwing",
    "Cloudbell",
    "Goldfinch",
    "Briar Watch",
    "Cloud Orchid",
  ],
  suitKeys = ["wing", "hart", "koi", "beetle", "ram", "sun", "briar", "rain"];
let frame = 0,
  look = 0,
  timer,
  shot,
  clock,
  playing = false,
  active,
  query = "";
const art = (k, c = "") =>
  '<img class="' + c + '" src="art/' + k + '.png" alt="">';
function hero() {
  return '<div class="hero"><div class="intro"><div class="crumb">Novua &nbsp; / &nbsp; Documentation</div><h1>Itemation</h1><p>Build animated armour, tools and cosmetics for Minecraft Java. Start with a working rig or study a move frame by frame.</p><a class="primary" href="#setup">Install Itemation <span>→</span></a></div><div class="display"><img tabindex="0" id="figure" title="Drag to rotate" draggable="false" src="art/suit0-0.webp" alt="Firecrest armour. Drag to rotate or use the arrow keys."><div class="orbit"><button aria-label="Previous suit" onclick="cycle(-1)">‹</button><span id="suitName">Firecrest</span><button aria-label="Next suit" onclick="cycle(1)">›</button></div></div></div>';
}
function turn(t) {
  frame = ((t % 32) + 32) % 32;
  $("figure").src = "art/suit" + look + "-" + frame + ".webp";
}
function cycle(d) {
  look = [0, 2, 3][([0, 2, 3].indexOf(look) + 3 + d) % 3];
  turn(0);
  $("suitName").textContent = suits[look];
  $("figure").alt =
    suits[look] + " armour. Drag to rotate or use the arrow keys.";
}
function orbit() {
  look = frame = 0;
  let e = $("figure"),
    start,
    base;
  e.onpointerdown = (v) => {
    start = v.clientX;
    base = frame;
    e.setPointerCapture(v.pointerId);
  };
  e.onpointermove = (v) => {
    if (e.hasPointerCapture(v.pointerId))
      turn(base + Math.round((v.clientX - start) / 9));
  };
  e.onkeydown = (v) => {
    if (["ArrowRight", "ArrowLeft"].includes(v.key)) {
      v.preventDefault();
      turn(frame + (v.key === "ArrowRight" ? 1 : -1));
    }
  };
  e.onfocus = e.onpointerenter = () => {
    for (let j = 0; j < 32; j++) {
      let img = new Image();
      img.src = "art/suit" + look + "-" + j + ".webp";
    }
  };
}
function links(items) {
  return (
    '<div class="links">' +
    items
      .map(
        ([k, id, t, h]) =>
          '<a href="#' +
          id +
          '">' +
          art(k) +
          "<span><b>" +
          t +
          "</b><small>" +
          h +
          "</small></span><i>→</i></a>",
      )
      .join("") +
    "</div>"
  );
}
function related(ids) {
  return sec(
    "Motion studies",
    links(
      ids.map((i) => {
        let s = db.samples[i - 1];
        return [s.id, "lab/" + s.id, s.name, s.collection + " · " + s.type];
      }),
    ),
  );
}
pages.welcome = () =>
  hero() +
  sec(
    "Where to begin",
    links([
      [
        "kp_ember",
        "build",
        "Create your first item",
        "Clone a rig, paint it and test your first swing.",
      ],
      [
        "ft_silk",
        "wear",
        "Fit a wearable",
        "Set up a helmet, wings or a complete armour set.",
      ],
      [
        "gw_rowan",
        "lab/gw_rowan",
        "Study an animation",
        "Scrub 20 examples and find the contact frame.",
      ],
      [
        "uh_spring",
        "config",
        "Configure a server",
        "Set up input routes and export a config.yml.",
      ],
    ]),
  ) +
  sec(
    "How it works",
    para(
      "The resource pack supplies the artwork. The server chooses when to play it for a player. Hand items use baked poses. Animated armour needs the matching equipment reader. Companions, props and some effects use display entities.",
    ),
  ) +
  para(
    "These pages use the Java 26.3 development build. Server files live in <code>plugins/Itemation/</code>. Wildcrest and the workshop examples are separate content packs. The studio previews show their motion outside Minecraft.",
  );
pages.setup = () =>
  para(
    "Use a private test server first. Check the versions that came with your plugin and add-on. The configuration reference here follows Itemation 1.2.6 on Paper 26.3.",
  ) +
  sec(
    "Install the base",
    ol([
      "Back up the server. Stop Paper and install <code>plugins/Itemation.jar</code>. Start once, run <code>/itemation status</code> and stop again.",
      "Open <code>plugins/Itemation/</code>. Keep a copy of config.yml and hands.yml before merging anything.",
      "Add one compatible pack. Choose the route below that matches its contents. Restart Paper and check the log for duplicate IDs.",
    ]),
  ) +
  sec(
    "Choose the right folder",
    table(
      ["You received", "What to do"],
      [
        [
          "Catalogue volume",
          "Put the intact volume ZIP with volume.properties in plugins/Itemation/packs/. Keep one version per ID.",
        ],
        [
          "Hand rig",
          "Merge the rig entries under the single rigs key in hands.yml. Enable the supplied client resources.",
        ],
        [
          "Equipment overlay",
          "Merge the supplied routes into config.yml. Install the matching client reader.",
        ],
        [
          "Companion JAR",
          "Follow the add-on instructions. Wildcrest uses its own JAR and commands.",
        ],
        [
          "Creator source kit",
          "Extract it outside the server. Source models and the distribution ZIP do not belong in packs/.",
        ],
      ],
    ),
  ) +
  sec(
    "Set the client pack order",
    para(
      "Enable Itemation-Resources.zip generated under plugins/Itemation. Put the compatible add-on overlay above it and the local reader above both. When serving a merged pack, update its download and SHA-1 with each change. Reconnect with resources enabled.",
    ),
  ) +
  sec(
    "Check the install",
    code("/lantern status") +
      code("/lantern verify") +
      code("/itemation hands test") +
      check(
        "Confirm expected entries in the log. If an add-on uses its own commands, check those too.",
      ),
  ) +
  more(
    "Apricot Post developer kit",
    para(
      "For the open examples merge both Ready/Open fragments into their matching files. Do not add catalogue volumes. For the full sandbox use both Ready/Sandbox fragments and the five individual Sandbox/packs ZIPs on a clean test instance. Use Extras.zip above the generated resources, or Ready/Resources.zip above a clean matching base. The optional Animation Lab/Playback.zip sits on top.",
    ),
  ) +
  jump("help", "Troubleshoot an install");
pages.build = () =>
  para(
    "Make a custom weapon with the Apricot Post developer kit. This exercise uses the included blade template. Rowan Gate shows how the same movement principles work with a shield.",
  ) +
  sec(
    "1. Prepare your copy",
    para(
      "Extract the kit and open a terminal in Apricot Post. Use Blockbench 5 and Python 3.10 or newer. Run each line separately.",
    ) +
      code("python -m pip install numpy Pillow") +
      code('python clone.py ew_ap_blade oak_blade "Oak blade" Work') +
      para(
        "Use a fresh Work folder. The clone keeps the hand motion. Catalogue-only events stay with their original IDs.",
      ),
  ) +
  sec(
    "2. Model around the grip",
    para(
      "Open <code>Work/oak_blade/oak_blade.bbmodel</code> in Free format. Keep grip and display_grip. Build the new guard around the existing handle. In Paint, use one pixel per model unit and check the edge from both sides. Save one embedded PNG.",
    ),
  ) +
  sec(
    "3. Set the swing",
    para(
      "Open Animate and select attack. Find the grip rotation key before contact. Change one axis by five degrees. Leave the contact and return keys in place. Watch the blade continue beyond the centre before it settles.",
    ) + study(1, "Compare Rowan Gate at tick 5 →"),
  ) +
  sec(
    "4. Bake the poses",
    code("python single.py Work/oak_blade Work/Build") +
      para(
        "The output includes hands.yml and Resources.zip. On the stopped test instance, merge the new rig into plugins/Itemation/hands.yml. Keep only one rigs heading. Enable the new resources above the base, then start the server.",
      ),
  ) +
  sec(
    "5. Try it",
    code("/itemation hands give PLAYER oak_blade") +
      para(
        "Replace PLAYER with the online name. Select the new item before running the next command.",
      ) +
      code("/itemation hands play PLAYER attack") +
      check(
        "Switch hands and compare first person with the view another player sees. Inspect the grip while moving.",
      ),
  ) +
  jump("hands", "Read the hand configuration");
pages.hands = () =>
  para(
    "The model supplies a pose for each tick. The controller selects a clip on the held item. The outside view needs a separate check because the camera and the player’s wrist use different transforms.",
  ) +
  sec(
    "Read a working rig",
    para(
      "This fragment comes from Gatewatch. It only works with the matching resources. Merge entries beneath rigs without repeating the heading.",
    ) + code(db.rig),
  ) +
  sec(
    "Map an input",
    para(
      "Every trigger must name a clip in this rig. The values under clips are durations in ticks. In Rowan Gate, attack lasts 15 ticks and the hit is on tick 5. Sneak-swap selects idle. Other packs can bind it to reload.",
    ),
  ) +
  sec(
    "Check both views",
    ol([
      "Align the weapon at the grip. For a pickaxe, the tine leads. For a hammer, the flat face leads.",
      "Keep sleeve geometry in the first-person view. Inspect the outside hand in third person and test the left hand.",
      "Check the real offhand slot for paired gear. A shield drawn for the local camera alone does not equip a second item.",
    ]),
  ) +
  sec(
    "Bring your own rig",
    para(
      "Use a unique lowercase ID with up to 40 characters, starting with a letter. Keep idle. The starter builder expects 2–32 clips of 2–600 ticks, up to 1,200 ticks in total. Use a valid base material.",
    ),
  ) +
  related([1, 2, 7]);
pages.wear = () =>
  para(
    "A helmet, a chest attachment and animated clothing take different paths through the client. Fit the model to its slot before changing the display transform.",
  ) +
  sec(
    "Wildcrest 1.2",
    para(
      "The eight sets below use the revised 16-pixel grid. Select a suit to generate its command. These examples require the separate Wildcrest companion and matching equipment reader.",
    ) +
      '<div class="suits">' +
      suits
        .map(
          (n, i) =>
            '<button onclick="pickSuit(' +
            i +
            ')"><img src="art/suit' +
            i +
            '-0.webp" alt="">' +
            n +
            "</button>",
        )
        .join("") +
      '</div><div id="issue"></div>',
  ) +
  sec(
    "Fit a suit",
    ol([
      "Follow the compatibility notes for your Wildcrest release. Stop the test instance, install Wildcrest.jar and merge the 16 supplied routes once. Enable sneak and start-clock.",
      "Load Wildcrest-Resources.zip above the matching base and keep the local reader above it. Restart and check /wildcrest status.",
      "Leave four slots free. Give the set, equip it and crouch for two seconds. With the default empty-hand action enabled, use air with both hands empty to trigger one cycle.",
    ]),
  ) +
  sec(
    "Hats and backwear",
    para(
      "A headwear idle can play through animated texture visibility. Its active pose sequence needs the matching controller. A back attachment uses the chest slot. A separate pair of cosmetic wings does not grant flight. Keep animation tables unscaled and lossless.",
    ),
  ) +
  related([11, 14, 15]);
function pickSuit(i) {
  $("issue").innerHTML = code(
    "/wildcrest give PLAYER wc_" + suitKeys[i] + " all",
  );
  document
    .querySelectorAll(".suits button")
    .forEach((b, j) => b.setAttribute("aria-pressed", i === j));
}
pages.motion = () =>
  para(
    "A pivot is where the group turns. Position keys offset it relative to the parent. In Blockbench move the pivot to the hinge, then test a small rotation before building the rest of the motion.",
  ) +
  sec(
    "Convert ticks to seconds",
    '<label>Ticks <input id="ticks" type="number" min="0" max="1200" value="5" oninput="calcTicks()"></label><p id="seconds">0.25 seconds at 20 TPS</p>',
  ) +
  sec(
    "Find the contact pose",
    para(
      "Scrub Rowan Gate to tick 5. Compare the position before contact with tick 7. The swing crosses the aim point and continues into recovery. With Redwing, look for the arrow leaving the string at tick 10.",
    ),
  ) +
  sec(
    "Keep the loop clean",
    para(
      "Match the last visible frame and the endpoint to the start. Check for overshoot between keys. Delay feathers and straps behind the main bone so they settle after it stops.",
    ),
  ) +
  related([1, 3, 14]);
pages.effects = () =>
  para(
    "The item motion and the effect can have different lengths. A pose shows where the hand goes. A Director score controls visual layers and timing. A working effect does not automatically add damage.",
  ) +
  sec(
    "Line up the release",
    para(
      "Inspect the release point in the animation library. Match the score’s hand_ticks with the hand clip length. Change the layer start in the score to test a delay. Keep its frames within the score duration.",
    ),
  ) +
  sec(
    "Test without combat",
    para(
      "Use a test server with combat set to false. The following commands use the Apricot Post sandbox blade. The visual examples below belong to Wildlight, a separate collection.",
    ) +
      code("/lantern give PLAYER ew_ap_blade") +
      para("Select the blade, then preview the score.") +
      code("/firelight preview PLAYER ew_ap_blade ability") +
      code("/firelight stop PLAYER") +
      note(
        "Vanilla combat still applies. Spell layers can use displays even when the held item itself uses baked poses.",
      ),
  ) +
  related([4, 9, 10]);
pages.files = () =>
  sec(
    "Server files",
    table(
      ["Path under plugins/Itemation", "Use"],
      [
        ["config.yml", "Signal routes, clocks and effect budgets."],
        ["hands.yml", "Rig IDs, clips and input mappings."],
        ["packs/", "Registered catalogue volumes only."],
        ["Itemation-Resources.zip", "Generated client resources."],
        [
          "Itemation-Resources.sha1",
          "Digest for the generated resource file.",
        ],
      ],
    ),
  ) +
  sec(
    "Creator files",
    table(
      ["Apricot Post", "What it contains"],
      [
        ["Models", "Blockbench 5 sources with one embedded texture."],
        ["camera.json", "View offsets, material and bindings for a hand."],
        ["contact.json", "Expected timing and contact points."],
        ["Events", "Director scores and wardrobe event information."],
        ["Ready", "Compiled client layers, fragments and test commands."],
        ["Animation Lab", "Replacement timelines, previews and Playback.zip."],
        ["Tools", "Builder modules used by the Python commands."],
      ],
    ),
  ) +
  sec(
    "Rebuild a collection",
    para(
      "Run from the kit folder using a new output name. Keep source IDs and bone names. Recheck the generated overlay before replacing the live pack.",
    ) +
      code("python export.py Build01") +
      code("python check.py Build01"),
  ) +
  jump("release", "Review the update checklist");

function lab(s) {
  return (
    '<p>Choose a study, then drag the timeline to inspect its motion. These are studio renders of the compiled models.</p><select id="library" aria-label="Select a motion study" onchange="location.hash=\'lab/\'+this.value">' +
    db.samples
      .map(
        (x, i) =>
          '<option value="' +
          x.id +
          '" ' +
          (s === x ? "selected" : "") +
          ">" +
          String(i + 1).padStart(2, "0") +
          "　" +
          x.name +
          " / " +
          x.type +
          "</option>",
      )
      .join("") +
    '</select><div class="screen"><canvas id="clip" width="576" height="352"></canvas><div class="transport"><button id="play">Play</button><input id="seek" type="range" aria-label="Frame" min="0" max="' +
    (s.frames - 1) +
    '"><output id="pos"></output></div></div><div class="row">' +
    btn("−1 tick", "seek(frame-1)") +
    (s.hit != null ? btn("Contact · " + s.hit, "seek(" + s.hit + ")") : "") +
    btn("+1 tick", "seek(frame+1)") +
    '<select id="speed" aria-label="Speed"><option value=".25">¼×</option><option selected value=".5">½×</option><option value="1">1×</option></select></div>' +
    sec(
      s.name,
      para(s.description) +
        para(
          "<b>" +
            s.collection +
            "</b> &nbsp; / &nbsp; " +
            s.clip +
            " · " +
            s.length +
            " ticks" +
            (s.frames > s.length
              ? " · " + (s.frames - s.length) + " additional effect ticks"
              : ""),
        ),
    ) +
    sec(
      "Inspect the pivot",
      para(
        "Select <code>" +
          esc(s.track[0]) +
          "</code> in the source project. Its pivot is <code>(" +
          s.track[1].pivot.join(", ") +
          ")</code>. Jump to a sampled key to compare the local rotation in degrees. End keys show the last rendered frame.",
      ) +
        table(
          ["Tick", "X", "Y", "Z"],
          s.track[1].keys.map(([t, x, y, z]) => [
            btn(t, "seek(" + t + ")"),
            x,
            y,
            z,
          ]),
        ),
    ) +
    sec(
      "More studies",
      '<div class="thumbs">' +
        db.samples
          .map(
            (x) =>
              '<a title="' +
              x.name +
              '" href="#lab/' +
              x.id +
              '" class="' +
              (s === x ? "selected" : "") +
              '">' +
              art(x.id) +
              "<span>" +
              x.name +
              "</span></a>",
          )
          .join("") +
        "</div>",
    )
  );
}
function seek(t, stop = true) {
  if (stop) {
    playing = false;
    $("play").textContent = "Play";
  }
  frame = Math.max(0, Math.min(active.frames - 1, Math.round(t)));
  $("seek").value = frame;
  $("pos").textContent = frame + "t / " + (frame / 20).toFixed(2) + "s";
  let g = $("clip").getContext("2d");
  g.clearRect(0, 0, 576, 352);
  if (shot.naturalWidth)
    g.drawImage(
      shot,
      (frame % 5) * 576,
      Math.floor(frame / 5) * 352,
      576,
      352,
      0,
      0,
      576,
      352,
    );
}
function player(s) {
  active = s;
  frame = s.hit ?? Math.floor(s.frames / 2);
  shot = new Image();
  shot.onload = () => {
    if ($("clip")) seek(frame, false);
  };
  shot.src = "art/" + s.id + "-motion.webp";
  $("seek").oninput = (e) => seek(+e.target.value);
  $("play").onclick = () => {
    playing = !playing;
    $("play").textContent = playing ? "Pause" : "Play";
  };
  let last = performance.now();
  timer = setInterval(() => {
    let now = performance.now();
    if (playing && now - last >= 50 / +$("speed").value) {
      seek((frame + 1) % s.frames, false);
      last = now - ((now - last) % (50 / +$("speed").value));
    }
  }, 10);
  playing = false;
}
function commands() {
  const rows = db.samples.filter((s) => s.commands);
  $("article")
    .querySelector("p")
    .insertAdjacentHTML(
      "afterend",
      '<section class="issue"><h3>Issue a workshop item</h3><p>Use the matching collection and hand configuration. Replace PLAYER with an online name.</p><div class="row"><input id="who" aria-label="Player" value="PLAYER"><select id="what" aria-label="Rig">' +
        rows
          .map((x) => '<option value="' + x.id + '">' + x.name + "</option>")
          .join("") +
        '</select><select id="action" aria-label="Clip"></select></div><div id="result"></div></section>',
    );
  function cmd() {
    let u = $("who").value;
    $("result").innerHTML = /^[a-zA-Z0-9_]{1,16}$/.test(u)
      ? code("/itemation hands give " + u + " " + $("what").value) +
        "Select the issued item." +
        code("/itemation hands play " + u + " " + $("action").value)
      : "Enter a valid username.";
  }
  $("what").onchange = () => {
    $("action").innerHTML = rows
      .find((x) => x.id === $("what").value)
      .commands.map((c) => "<option>" + c + "</option>")
      .join("");
    $("action").value = "attack";
    cmd();
  };
  $("who").oninput = $("action").onchange = cmd;
  $("what").onchange();
}
const previewKeys = [
  "lt_sprig",
  "uh_spring",
  "gw_rowan",
  "kp_ember",
  "ps_wick",
  "bl_morel",
  "kp_origami",
  "gw_heron",
  "ft_silk",
  "bb_daisy",
  "wl_sleet",
  "sb_chart",
  "kp_thunder",
  "ft_cottage",
  "ps_berry",
  "sb_doze",
];
const navlink = (i) =>
  '<a href="#' + topics[i][1] + '">' + topics[i][2] + "</a>";
function render() {
  clearInterval(timer);
  playing = false;
  document.body.classList.remove("drawer");
  $("results").hidden = true;
  $("find").value = "";
  let [key, id] = location.hash
      .slice(1)
      .replace(/^wiki\//, "")
      .split("/"),
    i = Math.max(
      0,
      topics.findIndex((t) => t[1] === key),
    ),
    [, k, title] = topics[i],
    s = db.samples.find((x) => x.id === id) || db.samples[0];
  document.title = (k === "lab" ? s.name : title) + " · Itemation Wiki";
  $("sidebar").innerHTML =
    topics
      .map(
        ([h, l, n], j) =>
          (h ? "<h4>" + h + "</h4>" : "") +
          '<a href="#' +
          l +
          '" ' +
          (i === j ? 'aria-current="page"' : "") +
          ">" +
          art(previewKeys[j]) +
          "<span>" +
          n +
          "</span></a>",
      )
      .join("") +
    '<h4>Performance</h4><a href="stress/">' + art("kp_ember") +
    '<span>Armour stress test</span></a><div class="version">Java Edition &nbsp; 26.3</div>';
  $("article").innerHTML =
    (k === "welcome"
      ? ""
      : '<div class="crumb"><a href="#welcome">Itemation</a> &nbsp; / &nbsp; ' +
        topics
          .slice(0, i + 1)
          .filter((t) => t[0])
          .at(-1)[0] +
        "</div><h1>" +
        title +
        "</h1>") +
    (k === "lab" ? lab(s) : pages[k]()) +
    "<footer>" +
    (i ? "<span>← " + navlink(i - 1) + "</span>" : "<span></span>") +
    (i < topics.length - 1 ? "<span>" + navlink(i + 1) + " →</span>" : "") +
    "</footer>";
  if (k === "welcome") orbit();
  if (k === "config") configUI();
  if (k === "lab") player(s);
  if (k === "access") commands();
  if (k === "wear") pickSuit(0);
  let hs = [...document.querySelectorAll("main h3")];
  $("rail").innerHTML =
    "<h4>On this page</h4>" +
    (k === "welcome"
      ? '<button onclick="scrollTo(0,0)">Introduction</button>'
      : "") +
    hs
      .map(
        (h, j) =>
          "<button onclick=\"document.querySelectorAll('main h3')[" +
          j +
          '].scrollIntoView()">' +
          esc(h.textContent) +
          "</button>",
      )
      .join("") +
    '<div class="aside-link">' +
    art(k === "welcome" ? "lt_sprig" : "kp_ember") +
    (k === "welcome"
      ? '<a href="#lab/lt_sprig">Sprig <span>↗</span></a><p>Watch the pincer snap in the animation library.</p>'
      : '<a href="#help">Troubleshooting →</a>') +
    "</div>";
  window.scrollTo(0, 0);
  $("sidebar")
    .querySelector("[aria-current]")
    .scrollIntoView({ block: "nearest" });
  window.scrollTo(0, 0);
}
$("openNav").onclick = () => document.body.classList.toggle("drawer");
$("find").oninput = () => {
  let q = $("find").value.trim().toLowerCase();
  $("results").hidden = !q;
  if (!q) return;
  let list = topics
    .filter(([h, k, t]) =>
      (
        h +
        " " +
        t +
        " " +
        (k === "lab" ? "" : pages[k]().replace(/<[^>]+>/g, " ")) +
        (k === "config" ? JSON.stringify(settings) : "")
      )
        .toLowerCase()
        .includes(q),
    )
    .map(([, k, t]) => '<a href="#' + k + '">' + t + "</a>");
  if ("performance fps benchmark armour stress test shaders firelight players".includes(q))
    list.push('<a href="stress/">Armour stress test</a>');
  let hits = db.samples
    .filter((x) =>
      [x.name, x.id, x.collection, x.type, x.clip]
        .join(" ")
        .toLowerCase()
        .includes(q),
    )
    .map((x) => '<a href="#lab/' + x.id + '">' + art(x.id) + x.name + "</a>");
  $("results").innerHTML =
    [...list, ...hits].join("") || "<p>No results. Try a clip or command.</p>";
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    $("results").hidden = true;
    document.body.classList.remove("drawer");
    $("find").blur();
  }
  if (e.key === "/" && !e.target.matches("input,select,textarea")) {
    e.preventDefault();
    $("find").focus();
  }
  if (e.key === "Enter" && e.target === $("find") && !$("results").hidden)
    $("results").querySelector("a")?.click();
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search")) $("results").hidden = true;
  if (e.target.closest("aside a")) document.body.classList.remove("drawer");
});
window.addEventListener("hashchange", render);
render();
