(function () {
  const KANDALUDAYA_DAYS = [
    {
      id: "day-1",
      dayLabel: "Day 1",
      date: "October 19, 2026 (Monday)",
      subtitle: "Parade, Opening & Sports Start",
      summary:
        "In Day 1 of Kandaludaya 2026, I joined the parade where all teams had to assemble at Cotabato Plaza by 5:00 AM, which was super early since I'm coming from Sultan Kudarat. After the assembly, we did the parade (Kagkuyog sa Lalan), and then after a bunch of events passed—around the afternoon, I think—we watched the short film competition at the CSU gymnasium. An unexpected brownout hit out of nowhere, so I ended up drawing a cartoon about it as part of my duty with the student publication, The Torch.",
      activities: [
        "Parade Assembly at City Plaza & Kagkuyog Sa Lalan Parade to CSU Sports Complex",
        "Saludo Competition and Banner Competition",
        "Opening Program at CSU Sports Complex, Grand Opening Kauyagan sa CotSU, and Solidarity Meeting",
        "Start of Sports Competitions, plus Short Film Contest and Dance Cinematography"
      ],
      photos: [
        { type: "image", src: "day1-kagkuyog-1.jpg", caption: "Day 1 — Kagkuyog sa Lalan" },
        { type: "image", src: "day1-kagkuyog-2.jpg", caption: "Day 1 — Kagkuyog sa Lalan" },
        { type: "image", src: "day1-short-films.jpg", caption: "Day 1 — Short Films" },
        { type: "video", src: "day1-banner.mp4", poster: "day1-banner.jpg", caption: "Day 1 — Banner Competition" },
        { type: "image", src: "day1-sports.jpg", caption: "Day 1 — Sports" },
        { type: "image", src: "day1-cartoon.jpg", caption: "Day 1 — CARTOON" },
        { type: "image", src: "day1-parade-1.jpg", caption: "Day 1 — Parade Assembly" },
        { type: "image", src: "day1-parade-2.jpg", caption: "Day 1 — Parade Assembly" }
      ]
    },
    {
      id: "day-2",
      dayLabel: "Day 2",
      date: "October 20, 2026 (Tuesday)",
      subtitle: "Sports & Literary Competitions",
      summary:
        "In Day 2 of Kandaludaya 2026, I didn't really do much since I'm not into debates and stuff like that. Plus, those events were at the AVR, which isn't that big and got super crowded, so I just made a cartoon referencing Day 1—specifically about putok or underarm odor (amoy sa kili-kili).",
      activities: [
        "Continuation of Sports Competitions at CSU Sports Complex and CSU LIGHTS Gymnasium",
        "Extemporaneous Speech and Dagliang Talumpati",
        "Essay Writing and Pagsusulat ng Sanaysay",
        "Story Telling, Pagkukuwento, and Quiz Bowl"
      ],
      photos: [
        { type: "image", src: "day2-cartoon.jpg", caption: "Day 2 — CARTOON" }
      ]
    },
    {
      id: "day-3",
      dayLabel: "Day 3",
      date: "October 21, 2026 (Wednesday)",
      subtitle: "Islamic, Visual Arts & Music",
      summary:
        "In Day 3 of Kandaludaya 2026, I didn't join any competitions myself, but as a student journalist, I'm still obliged to observe what's going on around campus. Because of that, I went around to check out the visual arts contests, ongoing sports, and other events to see how everyone was doing—especially since art is my main thing.",
      activities: [
        "Continuation of Sports Competitions at CSU Sports Complex",
        "Islamic Competitions: Qur'an Reading, Islamic Quiz Bowl, Calling of Azan, Khutbah, and Arabic Singing",
        "Visual Arts: Charcoal Rendering, On-the-Spot Poster Making, Pencil Drawing, and Painting",
        "Musical Competitions: Vocal Solo (Kundiman), Vocal Duet (OPM), Pop Solo (OPM), and Classical Guitar"
      ],
      photos: [
        { type: "image", src: "day3-arts-1.jpg", caption: "Day 3 — Visual Arts & Poster Making" },
        { type: "image", src: "day3-arts-2.jpg", caption: "Day 3 — Visual Arts & Poster Making" },
        { type: "image", src: "day3-music-1.jpg", caption: "Day 3 — Musical Performance" },
        { type: "image", src: "day3-music-2.jpg", caption: "Day 3 — Musical Performance" },
        { type: "image", src: "day3-sports.jpg", caption: "Day 3 — Sports" }
      ]
    },
    {
      id: "day-4",
      dayLabel: "Day 4",
      date: "October 22, 2026 (Thursday)",
      subtitle: "Debate & Dance Competitions",
      summary:
        "In Day 4 of Kandaludaya 2026, I watched an esports match to support my friend, checked out the contemporary dance performance, and also made another cartoon—this time about students treating an actual suggestion box like a garbage bin instead of using a real trash bin.",
      activities: [
        "Continuation of Sports Competitions at CSU Sports Complex",
        "Debate Competition at the AVR",
        "Dance Competitions at CSU LIGHTS Gym: Street Dance (Hip-Hop), Contemporary Dance, and Dance Sports"
      ],
      photos: [
        { type: "image", src: "day4-duty.jpg", caption: "Day 4 — Duty" },
        { type: "image", src: "day4-dance.jpg", caption: "Day 4 — Contemporary Dance" },
        { type: "image", src: "day4-esports-1.jpg", caption: "Day 4 — E-Sports" },
        { type: "image", src: "day4-esports-2.jpg", caption: "Day 4 — E-Sports" },
        { type: "image", src: "day4-extra.jpg", caption: "Day 4 — Highlight" }
      ]
    },
    {
      id: "day-5",
      dayLabel: "Day 5",
      date: "October 23, 2026 (Friday)",
      subtitle: "Championships, Theatre & Coronation",
      summary:
        "In Day 5 of Kandaludaya 2026, I went in the afternoon right as coronation prep was kicking off and saw a crazy long line of students waiting to get into the gym—which was kind of funny because most of them didn't even know they weren't gonna make it inside. Then during coronation night, Mr. CETC and Ms. CETC took home Mr. and Ms. Kandaludaya 2026, which got me super hyped because both winners came from my department!",
      activities: [
        "Championship Games of All Events at CSU Sports Complex",
        "Performing Arts: Radio Drama, Short and Sweet Play (Dialogue & Musical)",
        "Coronation Night for Mr. & Ms. CotSU 2026 at CSU LIGHTS Gym"
      ],
      photos: [
        { type: "image", src: "day5-line.jpg", caption: "Day 5 — Long line" },
        { type: "image", src: "day5-coronation-1.jpg", caption: "Day 5 — Coronation Night" },
        { type: "image", src: "day5-coronation-2.jpg", caption: "Day 5 — Coronation Night" }
      ]
    }
  ];

  const heroTitleEl = document.querySelector(".kda-hero-title");
  const showcaseBoxEl = document.getElementById("kdaShowcaseBox");
  const showcaseContentEl = document.getElementById("kdaShowcaseContent");

  let selectedDayId = null;
  let selectedPhotoIndex = null;
  let isAnimating = false;
  let swapTimer = null;
  let heroHideTimer = null;

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text || "");
    return div.innerHTML;
  }

  function setHeroTitleVisible(visible) {
    if (heroHideTimer) {
      clearTimeout(heroHideTimer);
      heroHideTimer = null;
    }

    if (visible) {
      heroTitleEl.classList.remove("is-collapsed");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          heroTitleEl.classList.remove("is-fading-out");
        });
      });
    } else {
      heroTitleEl.classList.add("is-fading-out");
      heroHideTimer = setTimeout(function () {
        heroTitleEl.classList.add("is-collapsed");
      }, 360);
    }
  }

  function setBoxMode(mode) {
    showcaseBoxEl.classList.remove("is-compact", "is-expanded", "is-photo-mode");
    if (mode === "photo") {
      showcaseBoxEl.classList.add("is-photo-mode");
      setHeroTitleVisible(false);
    } else if (mode === "day") {
      showcaseBoxEl.classList.add("is-expanded");
      setHeroTitleVisible(false);
    } else {
      showcaseBoxEl.classList.add("is-compact");
      setHeroTitleVisible(true);
    }
  }

  function syncGalleryHeightToLeftColumn() {
    const leftCol = showcaseContentEl.querySelector(".kda-left-col");
    const rightHeading = showcaseContentEl.querySelector(".kda-photos-heading");
    const grid = showcaseContentEl.querySelector(".kda-photos-grid.is-scrollable");
    if (!leftCol || !grid) return;

    if (window.innerWidth <= 900) {
      grid.style.removeProperty("--kda-gallery-max-h");
      return;
    }

    const leftHeight = leftCol.getBoundingClientRect().height;
    const headingHeight = rightHeading ? rightHeading.getBoundingClientRect().height + 10 : 0;
    const availableHeight = Math.max(360, Math.floor(leftHeight - headingHeight));
    grid.style.setProperty("--kda-gallery-max-h", availableHeight + "px");
  }

  window.addEventListener("resize", syncGalleryHeightToLeftColumn);

  window.addEventListener("keydown", function (e) {
    if (selectedDayId === null || selectedPhotoIndex === null) return;
    const day = KANDALUDAYA_DAYS.find(function (d) {
      return d.id === selectedDayId;
    });
    if (!day || !day.photos.length) return;

    if (e.key === "ArrowRight") {
      selectedPhotoIndex = (selectedPhotoIndex + 1) % day.photos.length;
      swapContent(renderSinglePhotoView);
    } else if (e.key === "ArrowLeft") {
      selectedPhotoIndex = (selectedPhotoIndex - 1 + day.photos.length) % day.photos.length;
      swapContent(renderSinglePhotoView);
    }
  });

  function renderFiveDayBoxes() {
    setBoxMode("compact");
    showcaseContentEl.innerHTML = `
      <div class="kda-days-row">
        ${KANDALUDAYA_DAYS.map(function (day) {
          return `
            <button type="button" class="kda-day-box" data-day-id="${escapeHtml(day.id)}">
              <span class="kda-day-label">${escapeHtml(day.dayLabel)}</span>
              <span class="kda-day-subtitle">${escapeHtml(day.subtitle)}</span>
              <span class="kda-day-hint">Click to view day documentary</span>
            </button>
          `;
        }).join("")}
      </div>
    `;

    showcaseContentEl.querySelectorAll(".kda-day-box").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (isAnimating) return;
        const clickedId = btn.getAttribute("data-day-id");
        fadeOutAllBoxesExcept(clickedId, function () {
          selectedDayId = clickedId;
          selectedPhotoIndex = null;
          swapContent(renderDayDetailView);
        });
      });
    });
  }

  function fadeOutAllBoxesExcept(chosenId, onDone) {
    isAnimating = true;
    setHeroTitleVisible(false);
    const allBoxes = showcaseContentEl.querySelectorAll(".kda-day-box");
    allBoxes.forEach(function (box) {
      if (box.getAttribute("data-day-id") !== chosenId) {
        box.classList.add("is-fading-away");
      }
    });

    setTimeout(function () {
      isAnimating = false;
      onDone();
    }, 240);
  }

  function renderThumbMedia(item) {
    const isVideo = item.type === "video";
    if (isVideo) {
      const posterAttr = item.poster ? ` poster="${escapeHtml(item.poster)}"` : "";
      const bgStyle = item.poster
        ? ` style="background-image: url('${escapeHtml(item.poster)}'); background-size: cover; background-position: center;"`
        : "";
      return `
        <video src="${escapeHtml(item.src)}"${posterAttr}${bgStyle} muted playsinline preload="auto"></video>
        <span class="kda-video-tag">VIDEO</span>
      `;
    }
    return `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy" />`;
  }

  function renderDayDetailView() {
    const day = KANDALUDAYA_DAYS.find(function (d) {
      return d.id === selectedDayId;
    });
    if (!day) {
      renderFiveDayBoxes();
      return;
    }

    setBoxMode("day");
    const hasManyPhotos = day.photos.length >= 5;

    showcaseContentEl.innerHTML = `
      <div class="kda-day-detail-layout">
        <div class="kda-left-col">
          <div class="kda-selected-day-card">
            <div class="kda-selected-day-top">
              <span class="kda-day-label">${escapeHtml(day.dayLabel)}</span>
              <span class="kda-day-date">${escapeHtml(day.date)}</span>
            </div>
            <div class="kda-day-subtitle">${escapeHtml(day.subtitle)}</div>
          </div>

          <button type="button" id="kdaBackToDaysBtn" class="kda-back-btn">&larr; Back to Days</button>

          <div class="kda-notes-panel">
            <h2 class="kda-notes-heading">What Happened on ${escapeHtml(day.dayLabel)}</h2>
            <p class="kda-notes-summary">${escapeHtml(day.summary)}</p>
            <ul class="kda-notes-list">
              ${day.activities.map(function (act) {
                return `<li>${escapeHtml(act)}</li>`;
              }).join("")}
            </ul>
          </div>
        </div>

        <div class="kda-right-col">
          <h2 class="kda-photos-heading">Gallery (${day.photos.length})</h2>
          <div class="kda-photos-grid ${hasManyPhotos ? "is-scrollable" : ""}">
            ${day.photos.map(function (photo, idx) {
              return `
                <button type="button" class="kda-photo-thumb-btn" data-photo-idx="${idx}">
                  ${renderThumbMedia(photo)}
                  <span class="kda-photo-caption">${escapeHtml(photo.caption)}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;

    document.getElementById("kdaBackToDaysBtn").addEventListener("click", function () {
      selectedDayId = null;
      selectedPhotoIndex = null;
      swapContent(renderFiveDayBoxes);
    });

    showcaseContentEl.querySelectorAll(".kda-photo-thumb-btn").forEach(function (thumbBtn) {
      thumbBtn.addEventListener("click", function () {
        selectedPhotoIndex = Number(thumbBtn.getAttribute("data-photo-idx")) || 0;
        swapContent(renderSinglePhotoView);
      });
    });

    requestAnimationFrame(syncGalleryHeightToLeftColumn);
  }

  function renderSinglePhotoView() {
    const day = KANDALUDAYA_DAYS.find(function (d) {
      return d.id === selectedDayId;
    });
    if (!day || !day.photos.length) {
      renderFiveDayBoxes();
      return;
    }

    const total = day.photos.length;
    const idx = ((selectedPhotoIndex % total) + total) % total;
    selectedPhotoIndex = idx;
    const currentItem = day.photos[idx];
    const isVideo = currentItem.type === "video";

    setBoxMode("photo");
    showcaseContentEl.innerHTML = `
      <div class="kda-photo-stage">
        <div class="kda-photo-stage-top">
          <button type="button" id="kdaBackToDayViewBtn" class="kda-back-btn">&larr; Back to ${escapeHtml(day.dayLabel)}</button>
          <span class="kda-photo-counter">${escapeHtml(day.dayLabel)} &bull; ${idx + 1} of ${total}</span>
        </div>

        <div id="kdaPhotoFrameWrap" class="kda-photo-frame-wrap">
          <button type="button" id="kdaPrevPhotoBtn" class="kda-nav-arrow-btn is-prev" aria-label="Previous media">&lsaquo;</button>
          ${
            isVideo
              ? `<video id="kdaActiveVideo" src="${escapeHtml(currentItem.src)}"${
                  currentItem.poster ? ` poster="${escapeHtml(currentItem.poster)}"` : ""
                } playsinline preload="metadata"></video>
                 <span id="kdaVideoPlayHint" class="kda-tap-play-pill">Tap to Play</span>`
              : `<img src="${escapeHtml(currentItem.src)}" alt="${escapeHtml(currentItem.caption)}" />`
          }
          <button type="button" id="kdaNextPhotoBtn" class="kda-nav-arrow-btn is-next" aria-label="Next media">&rsaquo;</button>
        </div>

        <p class="kda-photo-stage-caption">${escapeHtml(currentItem.caption)}</p>
      </div>
    `;

    document.getElementById("kdaBackToDayViewBtn").addEventListener("click", function () {
      selectedPhotoIndex = null;
      swapContent(renderDayDetailView);
    });

    const frameWrap = document.getElementById("kdaPhotoFrameWrap");
    const prevBtn = document.getElementById("kdaPrevPhotoBtn");
    const nextBtn = document.getElementById("kdaNextPhotoBtn");
    const videoEl = document.getElementById("kdaActiveVideo");
    const playHintEl = document.getElementById("kdaVideoPlayHint");

    if (videoEl) {
      videoEl.addEventListener("play", function () {
        if (playHintEl) playHintEl.textContent = "Tap to Pause";
      });
      videoEl.addEventListener("pause", function () {
        if (playHintEl) playHintEl.textContent = "Tap to Play";
      });
      videoEl.addEventListener("ended", function () {
        if (playHintEl) playHintEl.textContent = "Tap to Replay";
      });
    }

    function goNext() {
      selectedPhotoIndex = (selectedPhotoIndex + 1) % total;
      swapContent(renderSinglePhotoView);
    }

    function goPrev() {
      selectedPhotoIndex = (selectedPhotoIndex - 1 + total) % total;
      swapContent(renderSinglePhotoView);
    }

    prevBtn.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
    });
    nextBtn.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
    });

    prevBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      goPrev();
    });

    nextBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      goNext();
    });

    // 1-finger touch / pointer swipe (mobile & touch)
    let pointerStartX = null;
    let movedDistance = 0;

    frameWrap.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".kda-nav-arrow-btn")) return;
      pointerStartX = e.clientX;
      movedDistance = 0;
    });

    frameWrap.addEventListener("pointermove", function (e) {
      if (pointerStartX === null) return;
      const dx = e.clientX - pointerStartX;
      movedDistance = Math.abs(dx);
      frameWrap.classList.toggle("is-swiping-left", dx < -18);
      frameWrap.classList.toggle("is-swiping-right", dx > 18);
    });

    frameWrap.addEventListener("pointerup", function (e) {
      if (pointerStartX === null) return;
      const dx = e.clientX - pointerStartX;
      pointerStartX = null;
      frameWrap.classList.remove("is-swiping-left", "is-swiping-right");

      if (dx <= -45) {
        goNext();
      } else if (dx >= 45) {
        goPrev();
      } else if (movedDistance < 10 && videoEl) {
        if (videoEl.paused) {
          videoEl.play().catch(function () {});
        } else {
          videoEl.pause();
        }
      }
    });

    frameWrap.addEventListener("pointercancel", function () {
      pointerStartX = null;
      frameWrap.classList.remove("is-swiping-left", "is-swiping-right");
    });

    // 2-finger trackpad / multi-touch horizontal slide on desktop
    let wheelAccumX = 0;
    let wheelLock = false;

    frameWrap.addEventListener(
      "wheel",
      function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          if (wheelLock) return;

          wheelAccumX += e.deltaX;
          frameWrap.classList.toggle("is-swiping-left", wheelAccumX > 20);
          frameWrap.classList.toggle("is-swiping-right", wheelAccumX < -20);

          if (wheelAccumX >= 50) {
            wheelLock = true;
            wheelAccumX = 0;
            frameWrap.classList.remove("is-swiping-left", "is-swiping-right");
            goNext();
          } else if (wheelAccumX <= -50) {
            wheelLock = true;
            wheelAccumX = 0;
            frameWrap.classList.remove("is-swiping-left", "is-swiping-right");
            goPrev();
          }
        }
      },
      { passive: false }
    );
  }

  function swapContent(renderFn) {
    if (swapTimer) {
      clearTimeout(swapTimer);
      swapTimer = null;
    }
    isAnimating = true;
    showcaseContentEl.classList.add("is-fading-out");

    swapTimer = setTimeout(function () {
      swapTimer = null;
      renderFn();
      requestAnimationFrame(function () {
        showcaseContentEl.classList.remove("is-fading-out");
        isAnimating = false;
      });
    }, 180);
  }

  renderFiveDayBoxes();
})();
