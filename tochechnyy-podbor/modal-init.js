/* === script#pro1500kModalLightboxJS === */

    (function () {
      var modal = document.getElementById('p15AttModal');
      var backdrop = document.getElementById('p15AttBackdrop');
      var closeBtn = document.getElementById('p15AttClose');
      var audio = document.getElementById('p15InterviewAudio');

      function activatePane(pane) {
        if (!modal) return;
        modal.querySelectorAll('.p15-ptab').forEach(function (b) {
          var a = b.dataset.ptab === pane;
          b.classList.toggle('active', a);
          b.setAttribute('aria-selected', a ? 'true' : 'false');
        });
        modal.querySelectorAll('.p15-pane').forEach(function (p) {
          p.classList.toggle('active', p.dataset.pane === pane);
        });
        if (pane !== 'video' && audio && !audio.paused) {
          audio.pause();
        }
      }

      function openModal(pane) {
        if (!modal) return;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        activatePane(pane || 'dossier');
      }

      function closeModal() {
        if (!modal) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (audio && !audio.paused) audio.pause();
      }

      if (modal) {
        modal.querySelectorAll('.p15-ptab').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activatePane(btn.dataset.ptab);
          });
        });
      }

      if (closeBtn) closeBtn.addEventListener('click', closeModal);
      if (backdrop) backdrop.addEventListener('click', closeModal);
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeModal();
      });

      var vidBubble = document.getElementById('tgVideoBubble');
      if (vidBubble) {
        vidBubble.addEventListener('click', function () {
          openModal('video');
          if (audio && audio.paused) audio.play().catch(function () {});
        });
      }

      document.querySelectorAll('.p15-file-row').forEach(function (row) {
        row.addEventListener('click', function () {
          openModal(row.dataset.openPane || 'dossier');
        });
      });

      var liveDosBtn = document.getElementById('openLiveDossierBtn');
      if (liveDosBtn) {
        liveDosBtn.addEventListener('click', function () {
          openModal('dossier');
        });
      }
    })();
  



/* === script#pro1500kExactDocsPagerJS === */

    (function () {
      var scrollRoot = document.querySelector('#p15AttModal .p15-att-body');
      var pagerHandlers = [];
      function bindDocPagers() {
        if (scrollRoot) {
          pagerHandlers.forEach(function (fn) { scrollRoot.removeEventListener('scroll', fn); });
        }
        pagerHandlers = [];
        document.querySelectorAll('.doc-pager').forEach(function (pager) {
        var doc = pager.dataset.pager;
        var pages = Array.prototype.slice.call(document.querySelectorAll('.a4-page[data-doc="' + doc + '"]'));
        var pills = Array.prototype.slice.call(pager.querySelectorAll('.dp-pill'));
        var clickLockUntil = 0;

        function setActive(pgNum) {
          pills.forEach(function (pl) {
            pl.classList.toggle('active', parseInt(pl.dataset.pg, 10) === pgNum);
          });
        }

        function updateFromScroll() {
          if (!scrollRoot || Date.now() < clickLockUntil) return;
          var pane = pager.closest('.p15-pane');
          if (!pane || !pane.classList.contains('active')) return;
          var atBottom = scrollRoot.scrollTop + scrollRoot.clientHeight >= scrollRoot.scrollHeight - 24;
          if (atBottom && pages.length) {
            setActive(parseInt(pages[pages.length - 1].dataset.page, 10));
            return;
          }
          var rootTop = scrollRoot.getBoundingClientRect().top + Math.min(200, scrollRoot.clientHeight * 0.30);
          var activePg = 1;
          pages.forEach(function (p) {
            if (p.getBoundingClientRect().top <= rootTop) {
              activePg = parseInt(p.dataset.page, 10);
            }
          });
          setActive(activePg);
        }

        pills.forEach(function (pl) {
          pl.addEventListener('click', function () {
            var n = parseInt(pl.dataset.pg, 10);
            var target = pages.find(function (p) { return parseInt(p.dataset.page, 10) === n; });
            if (target && scrollRoot) {
              clickLockUntil = Date.now() + 500;
              setActive(n);
              var isLast = n === parseInt(pages[pages.length - 1].dataset.page, 10);
              var maxScroll = Math.max(0, scrollRoot.scrollHeight - scrollRoot.clientHeight);
              var offset = target.getBoundingClientRect().top - scrollRoot.getBoundingClientRect().top + scrollRoot.scrollTop - 58;
              var dest = isLast ? Math.min(maxScroll, Math.max(0, offset)) : Math.max(0, offset);
              scrollRoot.scrollTo({ top: dest, behavior: 'smooth' });
            }
          });
        });

        if (scrollRoot) {
          pagerHandlers.push(updateFromScroll);
          scrollRoot.addEventListener('scroll', updateFromScroll, { passive: true });
        }
        });
      }
      bindDocPagers();
      window.__p15BindDocPagers = bindDocPagers;

      document.querySelectorAll('#p15AttModal .p15-ptab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          if (scrollRoot) scrollRoot.scrollTop = 0;
          document.querySelectorAll('.doc-pager .dp-pill').forEach(function (pl) {
            pl.classList.toggle('active', parseInt(pl.dataset.pg, 10) === 1);
          });
        });
      });

      // Keep main Telemost stage + mini thumbnail synced with active speaker
      var hrThumb = document.getElementById('tmTileHr');
      var candThumb = document.getElementById('tmTileCand');
      var stageMain = document.getElementById('tmStageMain');
      if (hrThumb && stageMain && window.MutationObserver) {
        new MutationObserver(function () {
          var hrSpeaking = hrThumb.classList.contains('speaking');
          stageMain.classList.toggle('speaking', !hrSpeaking);
          if (candThumb) candThumb.classList.toggle('speaking', !hrSpeaking);
        }).observe(hrThumb, { attributes: true, attributeFilter: ['class'] });
      }
      // Sync mini candidate avatar letter & name
      var mainName = document.getElementById('p15VidName');
      var miniName = document.getElementById('p15VidNameMini');
      var mainAv = document.getElementById('p15VidAv');
      var miniAv = document.getElementById('p15VidAvMini');
      if (mainName && window.MutationObserver) {
        new MutationObserver(function () {
          if (miniName) miniName.textContent = mainName.textContent;
          if (miniAv && mainAv) miniAv.textContent = mainAv.textContent;
        }).observe(mainName, { childList: true, characterData: true, subtree: true });
      }
    })();