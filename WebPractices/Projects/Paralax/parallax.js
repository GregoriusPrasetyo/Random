/**
 * Parallax Engine & Interactive Experiences
 * Somewhere in Jkt
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollProgressBar();
    initParticleCanvas();
    initParallaxScroll();
    initMouseTilt();
    initAudioVisualizers();
    initAudioControls();
    initPoemInteractions();
    initGalleryLightbox();
    initPhotoUploader();
    initEpilogueNotes();
    initSmoothAnchorLinks();
});

/* ==========================================================================
   1. SCROLL PROGRESS BAR
   ========================================================================== */
function initScrollProgressBar() {
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;

    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
        bar.style.width = `${progress}%`;
    }, { passive: true });
}

/* ==========================================================================
   2. PARALLAX LIGHT DUST PARTICLES (MOVES STRICTLY WHEN SCROLLING)
   ========================================================================== */
function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const count = Math.min(45, Math.floor(width / 30));

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            baseY: Math.random() * height,
            radius: Math.random() * 2 + 0.6,
            alpha: Math.random() * 0.45 + 0.2,
            speedFactor: 0.15 + (i % 6) * 0.08
        });
    }

    function renderParticlesOnScroll() {
        ctx.clearRect(0, 0, width, height);
        const scrollY = window.scrollY;

        particles.forEach((p) => {
            // Particle Y position is directly linked to scrollY (moves only when scroll!)
            let y = (p.baseY - scrollY * p.speedFactor) % height;
            if (y < 0) y += height;

            ctx.beginPath();
            ctx.arc(p.x, y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(244, 192, 130, ${p.alpha})`;
            ctx.fill();
        });
    }

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        renderParticlesOnScroll();
    });

    // Render initially
    renderParticlesOnScroll();

    // Re-render strictly on scroll
    window.addEventListener('scroll', renderParticlesOnScroll, { passive: true });
}

/* ==========================================================================
   3. HIGH-PERFORMANCE PARALLAX SCROLL ENGINE (MOVE WHEN SCROLL)
   ========================================================================== */
function initParallaxScroll() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    const siteBg = document.getElementById('site-parallax-bg');
    let ticking = false;

    function updateParallax() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        // Background moves strictly linked to scroll position
        if (siteBg) {
            const bgOffset = -scrollY * 0.28;
            siteBg.style.transform = `translate3d(0px, ${bgOffset.toFixed(2)}px, 0px)`;
        }

        parallaxElements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            // Check if element is near viewport
            if (rect.bottom >= -200 && rect.top <= windowHeight + 200) {
                const speed = parseFloat(el.getAttribute('data-speed') || '0.1');
                const direction = el.getAttribute('data-direction') || 'vertical';
                const centerOffset = (rect.top + rect.height / 2) - windowHeight / 2;
                const distance = centerOffset * speed;

                if (direction === 'vertical') {
                    el.style.transform = `translate3d(0px, ${distance.toFixed(2)}px, 0px)`;
                } else if (direction === 'horizontal') {
                    el.style.transform = `translate3d(${distance.toFixed(2)}px, 0px, 0px)`;
                } else if (direction === 'both') {
                    const hSpeed = parseFloat(el.getAttribute('data-hspeed') || '0.05');
                    el.style.transform = `translate3d(${(centerOffset * hSpeed).toFixed(2)}px, ${distance.toFixed(2)}px, 0px)`;
                } else if (direction === 'scale') {
                    const scaleFactor = 1 + Math.min(0.25, Math.abs(distance) * 0.0005);
                    el.style.transform = `translate3d(0px, ${distance.toFixed(2)}px, 0px) scale(${scaleFactor.toFixed(3)})`;
                }
            }
        });

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });

    updateParallax();
}

/* ==========================================================================
   4. MOUSE TILT (DISABLED FOR PURE SCROLL-DRIVEN PARALLAX)
   ========================================================================== */
function initMouseTilt() {
    // Background and elements move strictly on scroll; no mouse-displacement
}

/* ==========================================================================
   5. AUDIO VISUALIZERS (DOCK & SOUNDSCAPE SECTION)
   ========================================================================== */
function initAudioVisualizers() {
    const dockCanvas = document.getElementById('dock-visualizer-canvas');
    const heroVisualizer = document.getElementById('section-visualizer-canvas');

    const dockCtx = dockCanvas ? dockCanvas.getContext('2d') : null;
    const heroCtx = heroVisualizer ? heroVisualizer.getContext('2d') : null;

    function renderVisualizers() {
        requestAnimationFrame(renderVisualizers);

        const freqData = window.ambientAudio ? window.ambientAudio.getFrequencyData() : new Uint8Array(32);
        const isPlaying = window.ambientAudio && window.ambientAudio.isPlaying;

        // Render Dock Visualizer Bars
        if (dockCanvas && dockCtx) {
            dockCtx.clearRect(0, 0, dockCanvas.width, dockCanvas.height);
            const barCount = 18;
            const barWidth = dockCanvas.width / barCount - 2;

            for (let i = 0; i < barCount; i++) {
                const sampleIndex = Math.floor((i / barCount) * (freqData.length / 2));
                let value = isPlaying ? freqData[sampleIndex] || 0 : 4;
                const barHeight = Math.max(2, (value / 255) * dockCanvas.height * 0.95);
                const x = i * (barWidth + 2);
                const y = dockCanvas.height - barHeight;

                const gradient = dockCtx.createLinearGradient(0, y, 0, dockCanvas.height);
                gradient.addColorStop(0, '#ffb86c');
                gradient.addColorStop(1, '#c76c33');

                dockCtx.fillStyle = gradient;
                dockCtx.fillRect(x, y, barWidth, barHeight);
            }
        }

        // Render Soundscape Sanctuary Full Visualizer
        if (heroVisualizer && heroCtx) {
            heroCtx.clearRect(0, 0, heroVisualizer.width, heroVisualizer.height);
            const width = heroVisualizer.width;
            const height = heroVisualizer.height;
            const centerX = width / 2;
            const centerY = height / 2;

            // Draw glowing concentric frequency circle
            const bassAvg = (freqData[1] + freqData[2] + freqData[3]) / (3 * 255);
            const pulseRadius = 55 + (isPlaying ? bassAvg * 40 : 0);

            heroCtx.beginPath();
            heroCtx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2);
            heroCtx.strokeStyle = `rgba(244, 192, 130, ${isPlaying ? 0.6 : 0.2})`;
            heroCtx.lineWidth = 2;
            heroCtx.shadowBlur = isPlaying ? 20 : 5;
            heroCtx.shadowColor = '#e89542';
            heroCtx.stroke();

            // Waveform line across center
            heroCtx.beginPath();
            const step = width / (freqData.length / 2);
            for (let i = 0; i < freqData.length / 2; i++) {
                const amp = isPlaying ? (freqData[i] / 255 - 0.5) * 80 : Math.sin(i * 0.3) * 6;
                const x = i * step;
                const y = centerY + amp;
                if (i === 0) heroCtx.moveTo(x, y);
                else heroCtx.lineTo(x, y);
            }
            heroCtx.strokeStyle = 'rgba(232, 149, 66, 0.85)';
            heroCtx.lineWidth = 2.5;
            heroCtx.stroke();
            heroCtx.shadowBlur = 0;
        }
    }

    renderVisualizers();
}

/* ==========================================================================
   6. AUDIO CONTROLS & DOCK WIDGET
   ========================================================================== */
function initAudioControls() {
    const dockPlayBtn = document.getElementById('dock-play-btn');
    const heroPlayBtn = document.getElementById('hero-play-sound-btn');
    const soundscapeToggleBtn = document.getElementById('soundscape-toggle-btn');
    const headerAudioBtn = document.getElementById('header-audio-btn');
    const volumeSlider = document.getElementById('audio-volume-slider');
    const muteBtn = document.getElementById('audio-mute-btn');
    const trackSelect = document.getElementById('audio-track-selector');
    const audioTrackLabel = document.getElementById('audio-current-track-name');

    const updatePlayButtons = (isPlaying) => {
        const text = isPlaying ? 'Pause' : 'Play';
        const iconSvgPlay = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
        const iconSvgPause = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
        const icon = isPlaying ? iconSvgPause : iconSvgPlay;

        if (dockPlayBtn) dockPlayBtn.innerHTML = `${icon} <span>${text}</span>`;
        if (soundscapeToggleBtn) soundscapeToggleBtn.innerHTML = `${icon} <span>${isPlaying ? 'Hentikan Bunyi' : 'Putar Lanskap Suara'}</span>`;
        if (headerAudioBtn) {
            headerAudioBtn.classList.toggle('playing', isPlaying);
            headerAudioBtn.setAttribute('title', isPlaying ? 'Pause Ambient Sound' : 'Play Ambient Sound');
        }
        if (heroPlayBtn) {
            heroPlayBtn.innerHTML = isPlaying ? '⏸ Jeda Suara' : '🎧 Putar Suara Senja';
        }
    };

    const handleToggle = async () => {
        const isPlaying = await window.ambientAudio.togglePlay();
        updatePlayButtons(isPlaying);
    };

    if (dockPlayBtn) dockPlayBtn.addEventListener('click', handleToggle);
    if (heroPlayBtn) heroPlayBtn.addEventListener('click', handleToggle);
    if (soundscapeToggleBtn) soundscapeToggleBtn.addEventListener('click', handleToggle);
    if (headerAudioBtn) headerAudioBtn.addEventListener('click', handleToggle);

    window.addEventListener('audioStateChange', (e) => {
        updatePlayButtons(e.detail.isPlaying);
    });

    if (volumeSlider) {
        volumeSlider.addEventListener('input', (e) => {
            window.ambientAudio.setVolume(parseFloat(e.target.value));
        });
    }

    if (muteBtn) {
        muteBtn.addEventListener('click', () => {
            const isMuted = window.ambientAudio.toggleMute();
            muteBtn.classList.toggle('muted', isMuted);
            muteBtn.innerHTML = isMuted
                ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`
                : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;
        });
    }

    if (trackSelect) {
        trackSelect.addEventListener('change', (e) => {
            const mode = e.target.value;
            window.ambientAudio.setMode(mode);
            const selectedText = trackSelect.options[trackSelect.selectedIndex].text;
            if (audioTrackLabel) audioTrackLabel.textContent = selectedText;
        });
    }

    // Spacebar to toggle audio (unless typing in input/textarea)
    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
            e.preventDefault();
            handleToggle();
        }
    });
}

/* ==========================================================================
   7. POEM INTERACTIVITY & BILINGUAL TOGGLE
   ========================================================================== */
function initPoemInteractions() {
    const langBtnId = document.getElementById('lang-id-btn');
    const langBtnEn = document.getElementById('lang-en-btn');
    const poemCards = document.querySelectorAll('.poem-card');
    const verses = document.querySelectorAll('.verse-line');

    let currentLang = 'id';

    const setLanguage = (lang) => {
        currentLang = lang;
        document.body.setAttribute('data-poem-lang', lang);

        if (langBtnId) langBtnId.classList.toggle('active', lang === 'id');
        if (langBtnEn) langBtnEn.classList.toggle('active', lang === 'en');

        document.querySelectorAll('[data-lang-id]').forEach((el) => {
            el.style.opacity = '0';
            setTimeout(() => {
                el.textContent = lang === 'id' ? el.getAttribute('data-lang-id') : el.getAttribute('data-lang-en');
                el.style.opacity = '1';
            }, 200);
        });
    };

    if (langBtnId) langBtnId.addEventListener('click', () => setLanguage('id'));
    if (langBtnEn) langBtnEn.addEventListener('click', () => setLanguage('en'));

    // Verse interaction: click to chime and focus
    verses.forEach((verse, idx) => {
        verse.addEventListener('click', () => {
            verses.forEach((v) => v.classList.remove('active-verse'));
            verse.classList.add('active-verse');
            if (window.ambientAudio) {
                window.ambientAudio.playChime(idx);
            }
        });
    });

    // Poem Stanza Creator Modal
    const openAddStanzaBtn = document.getElementById('open-add-stanza-btn');
    const stanzaModal = document.getElementById('stanza-modal');
    const closeStanzaModal = document.getElementById('close-stanza-modal');
    const stanzaForm = document.getElementById('stanza-form');

    if (openAddStanzaBtn && stanzaModal) {
        openAddStanzaBtn.addEventListener('click', () => {
            stanzaModal.classList.add('open');
        });
    }

    if (closeStanzaModal && stanzaModal) {
        closeStanzaModal.addEventListener('click', () => {
            stanzaModal.classList.remove('open');
        });
    }

    if (stanzaForm) {
        stanzaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('stanza-title-input').value.trim();
            const location = document.getElementById('stanza-loc-input').value.trim() || 'Jakarta Selatan';
            const lines = document.getElementById('stanza-text-input').value.trim().split('\n').filter(Boolean);

            if (lines.length === 0) return;

            addNewStanzaToDOM(title, location, lines);
            stanzaModal.classList.remove('open');
            stanzaForm.reset();
        });
    }
}

function addNewStanzaToDOM(title, location, lines) {
    const container = document.getElementById('poem-stanzas-container');
    if (!container) return;

    const count = container.querySelectorAll('.poem-card').length + 1;
    const card = document.createElement('div');
    card.className = 'poem-card tilt-card';
    card.setAttribute('data-parallax', '');
    card.setAttribute('data-speed', '0.08');

    const linesHtml = lines.map((l) => `<p class="verse-line">${escapeHTML(l)}</p>`).join('');

    card.innerHTML = `
        <div class="card-glow"></div>
        <div class="stanza-header">
            <span class="stanza-number">0${count}</span>
            <span class="stanza-location">${escapeHTML(location)}</span>
        </div>
        <h3 class="stanza-title">${escapeHTML(title || 'Bait Tambahan')}</h3>
        <div class="stanza-verses">
            ${linesHtml}
        </div>
    `;

    container.appendChild(card);
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Rebind verse chime
    card.querySelectorAll('.verse-line').forEach((v, idx) => {
        v.addEventListener('click', () => {
            if (window.ambientAudio) window.ambientAudio.playChime(idx);
            v.classList.toggle('active-verse');
        });
    });
}

/* ==========================================================================
   8. PHOTO GALLERY LIGHTBOX & PREVIEW
   ========================================================================== */
function initGalleryLightbox() {
    const lightbox = document.getElementById('photo-lightbox');
    const lightboxImg = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    let currentIndex = 0;
    const getPhotoCards = () => document.querySelectorAll('.gallery-card');

    const openLightbox = (index) => {
        const cards = getPhotoCards();
        if (index < 0 || index >= cards.length) return;
        currentIndex = index;

        const card = cards[index];
        const img = card.querySelector('img');
        const title = card.querySelector('.photo-card-title')?.textContent || 'Sudut Jakarta';
        const caption = card.querySelector('.photo-card-caption')?.textContent || '';

        if (lightboxImg && img) {
            lightboxImg.src = img.src;
            lightboxImg.onerror = function() {
                this.onerror = null;
                const fallback = img.getAttribute('data-fallback');
                if (fallback) this.src = fallback;
            };
        }
        if (lightboxTitle) lightboxTitle.textContent = title;
        if (lightboxCaption) lightboxCaption.textContent = caption;

        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    };

    document.addEventListener('click', (e) => {
        const card = e.target.closest('.gallery-card');
        if (card && !e.target.closest('.photo-upload-trigger')) {
            const cards = Array.from(getPhotoCards());
            const index = cards.indexOf(card);
            if (index !== -1) openLightbox(index);
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const cards = getPhotoCards();
            currentIndex = (currentIndex - 1 + cards.length) % cards.length;
            openLightbox(currentIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const cards = getPhotoCards();
            currentIndex = (currentIndex + 1) % cards.length;
            openLightbox(currentIndex);
        });
    }

    window.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevBtn?.click();
        if (e.key === 'ArrowRight') nextBtn?.click();
    });
}

/* ==========================================================================
   9. USER PHOTO & AUDIO UPLOADER
   ========================================================================== */
function initPhotoUploader() {
    const photoInput = document.getElementById('user-photo-input');
    const uploadBtn = document.getElementById('upload-photo-btn');
    const galleryGrid = document.getElementById('gallery-grid');

    if (uploadBtn && photoInput) {
        uploadBtn.addEventListener('click', () => photoInput.click());
    }

    if (photoInput) {
        photoInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            files.forEach((file) => {
                if (!file.type.startsWith('image/')) return;
                const reader = new FileReader();
                reader.onload = (event) => {
                    addNewPhotoCard(event.target.result, file.name.replace(/\.[^/.]+$/, ''));
                };
                reader.readAsDataURL(file);
            });
        });
    }

    // Audio upload input
    const audioInput = document.getElementById('user-audio-input');
    const uploadAudioBtn = document.getElementById('upload-audio-btn');

    if (uploadAudioBtn && audioInput) {
        uploadAudioBtn.addEventListener('click', () => audioInput.click());
    }

    if (audioInput) {
        audioInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file && window.ambientAudio) {
                window.ambientAudio.loadCustomFile(file);
                const trackLabel = document.getElementById('audio-current-track-name');
                if (trackLabel) trackLabel.textContent = `🎵 ${file.name}`;
            }
        });
    }
}

function addNewPhotoCard(src, title) {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    const card = document.createElement('div');
    card.className = 'gallery-card tilt-card';
    card.setAttribute('data-parallax', '');
    card.setAttribute('data-speed', (Math.random() * 0.2 - 0.1).toFixed(2));

    card.innerHTML = `
        <div class="card-glow"></div>
        <div class="photo-frame">
            <img src="${src}" alt="${escapeHTML(title)}" loading="lazy">
        </div>
        <div class="photo-card-info">
            <h4 class="photo-card-title">${escapeHTML(title)}</h4>
            <p class="photo-card-caption">Koleksi Pribadi • Jakarta Selatan</p>
        </div>
    `;

    grid.insertBefore(card, grid.firstChild);
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ==========================================================================
   10. EPILOGUE INTERACTIVE NOTES WALL
   ========================================================================== */
function initEpilogueNotes() {
    const noteForm = document.getElementById('epilogue-note-form');
    const noteInput = document.getElementById('epilogue-note-text');
    const authorInput = document.getElementById('epilogue-note-author');
    const wall = document.getElementById('notes-wall');

    if (noteForm && noteInput && wall) {
        noteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = noteInput.value.trim();
            const author = authorInput?.value.trim() || 'Anonim di Selatan';

            if (!text) return;

            const note = document.createElement('div');
            note.className = 'sticky-note';
            note.style.transform = `rotate(${(Math.random() * 8 - 4).toFixed(1)}deg)`;
            note.innerHTML = `
                <p class="note-quote">“${escapeHTML(text)}”</p>
                <span class="note-author">— ${escapeHTML(author)}</span>
            `;

            wall.insertBefore(note, wall.firstChild);
            noteInput.value = '';
            if (authorInput) authorInput.value = '';

            if (window.ambientAudio) window.ambientAudio.playChime(3);
        });
    }
}

/* ==========================================================================
   11. SMOOTH ANCHOR NAVIGATION
   ========================================================================== */
function initSmoothAnchorLinks() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function escapeHTML(str) {
    const div = document.createElement('div');
    div.innerText = str;
    return div.innerHTML;
}

