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

    prevBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      goPrev();
    });

    nextBtn.addEventListener("click", function (e) {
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
          if (wheelLock || isAnimating) return;

          wheelAccumX += e.deltaX;
          frameWrap.classList.toggle("is-swiping-left", wheelAccumX > 20);
          frameWrap.classList.toggle("is-swiping-right", wheelAccumX < -20);

          if (wheelAccumX >= 55) {
            wheelLock = true;
            wheelAccumX = 0;
            frameWrap.classList.remove("is-swiping-left", "is-swiping-right");
            goNext();
          } else if (wheelAccumX <= -55) {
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
