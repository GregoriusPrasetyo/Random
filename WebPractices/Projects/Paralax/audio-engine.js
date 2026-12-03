/**
 * Ambient Audio Engine for Somewhere in Jkt
 * Supports:
 * 1. Audio element playback (Local .wav / .mp3)
 * 2. Real-time procedural Web Audio API generative ambient synth & rain soundscapes
 * 3. Real-time Web Audio AnalyserNode for reactive canvas visualizers
 * 4. User audio upload & playback
 */

class AmbientAudioEngine {
    constructor() {
        this.audioCtx = null;
        this.analyser = null;
        this.gainNode = null;
        this.audioElement = null;
        this.elementSource = null;
        this.isPlaying = false;
        this.currentMode = 'recorded'; // 'recorded' | 'generative-chords' | 'generative-rain' | 'custom'
        this.volume = 0.75;
        this.isMuted = false;

        // Generative synth state
        this.synthInterval = null;
        this.rainGain = null;
        this.vinylGain = null;
        this.synthGain = null;
        this.rainSource = null;
        this.vinylSource = null;

        this.initElement();
    }

    initElement() {
        this.audioElement = new Audio();
        this.audioElement.src = 'audio/jakarta-twilight.wav';
        this.audioElement.loop = true;
        this.audioElement.preload = 'metadata';
        this.audioElement.volume = this.volume;

        this.audioElement.addEventListener('ended', () => {
            if (!this.audioElement.loop) {
                this.setPlayState(false);
            }
        });
    }

    setupAudioContext() {
        if (this.audioCtx) return;

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new AudioContext();

        this.analyser = this.audioCtx.createAnalyser();
        this.analyser.fftSize = 128;
        this.analyser.smoothingTimeConstant = 0.8;

        this.gainNode = this.audioCtx.createGain();
        this.gainNode.gain.setValueAtTime(this.volume, this.audioCtx.currentTime);

        // Connect audio element source to analyser and output
        try {
            this.elementSource = this.audioCtx.createMediaElementSource(this.audioElement);
            this.elementSource.connect(this.gainNode);
        } catch (e) {
            console.warn('MediaElementSource already connected or CORS warning:', e);
        }

        this.gainNode.connect(this.analyser);
        this.analyser.connect(this.audioCtx.destination);
    }

    async togglePlay() {
        if (!this.audioCtx) {
            this.setupAudioContext();
        }

        if (this.audioCtx.state === 'suspended') {
            await this.audioCtx.resume();
        }

        if (this.isPlaying) {
            this.pause();
        } else {
            await this.play();
        }
        return this.isPlaying;
    }

    async play() {
        if (!this.audioCtx) this.setupAudioContext();
        if (this.audioCtx.state === 'suspended') await this.audioCtx.resume();

        if (this.currentMode === 'recorded' || this.currentMode === 'custom') {
            try {
                await this.audioElement.play();
                this.setPlayState(true);
            } catch (err) {
                console.warn('Audio element play failed, falling back to generative mode:', err);
                this.setMode('generative-chords');
                this.startGenerativeSynth();
                this.setPlayState(true);
            }
        } else {
            this.startGenerativeSynth();
            this.setPlayState(true);
        }
    }

    pause() {
        if (this.audioElement) {
            this.audioElement.pause();
        }
        this.stopGenerativeSynth();
        this.setPlayState(false);
    }

    setPlayState(playing) {
        this.isPlaying = playing;
        document.body.classList.toggle('audio-is-playing', playing);
        window.dispatchEvent(new CustomEvent('audioStateChange', {
            detail: { isPlaying: this.isPlaying, mode: this.currentMode }
        }));
    }

    setVolume(val) {
        this.volume = Math.max(0, Math.min(1, val));
        if (this.audioElement) {
            this.audioElement.volume = this.volume;
        }
        if (this.gainNode && this.audioCtx) {
            this.gainNode.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.audioCtx.currentTime);
        }
        window.dispatchEvent(new CustomEvent('audioVolumeChange', { detail: { volume: this.volume } }));
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.gainNode && this.audioCtx) {
            this.gainNode.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.audioCtx.currentTime);
        }
        if (this.audioElement) {
            this.audioElement.muted = this.isMuted;
        }
        return this.isMuted;
    }

    setMode(mode) {
        const wasPlaying = this.isPlaying;
        if (wasPlaying) {
            this.pause();
        }
        this.currentMode = mode;

        if (mode === 'recorded') {
            this.audioElement.src = 'audio/jakarta-twilight.wav';
        }

        if (wasPlaying) {
            this.play();
        }

        window.dispatchEvent(new CustomEvent('audioModeChange', { detail: { mode: this.currentMode } }));
    }

    loadCustomFile(file) {
        if (!file) return;
        const url = URL.createObjectURL(file);
        const wasPlaying = this.isPlaying;
        if (wasPlaying) this.pause();

        this.currentMode = 'custom';
        this.audioElement.src = url;
        this.audioElement.load();

        if (wasPlaying) {
            this.play();
        }
        window.dispatchEvent(new CustomEvent('customFileLoaded', { detail: { name: file.name } }));
    }

    // --- PROCEDURAL GENERATIVE SYNTH ENGINE ---
    startGenerativeSynth() {
        if (!this.audioCtx) this.setupAudioContext();

        this.stopGenerativeSynth();

        const now = this.audioCtx.currentTime;

        // Master synth gain node
        this.synthGain = this.audioCtx.createGain();
        this.synthGain.gain.setValueAtTime(0.5, now);
        this.synthGain.connect(this.gainNode);

        // Rain generator
        this.startRainNoise();

        // Vinyl crackle generator
        this.startVinylNoise();

        // Play chord loops if mode is 'generative-chords'
        if (this.currentMode === 'generative-chords') {
            this.startChordProgression();
        }
    }

    stopGenerativeSynth() {
        if (this.synthInterval) {
            clearInterval(this.synthInterval);
            this.synthInterval = null;
        }
        if (this.rainSource) {
            try { this.rainSource.stop(); } catch (e) {}
            this.rainSource = null;
        }
        if (this.vinylSource) {
            try { this.vinylSource.stop(); } catch (e) {}
            this.vinylSource = null;
        }
    }

    startRainNoise() {
        if (!this.audioCtx) return;
        const bufferSize = this.audioCtx.sampleRate * 2;
        const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
        const data = buffer.getChannelData(0);

        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            // Pink noise filter approximation
            lastOut = (lastOut + 0.02 * white) / 1.02;
            data[i] = lastOut * 3.5;
        }

        this.rainSource = this.audioCtx.createBufferSource();
        this.rainSource.buffer = buffer;
        this.rainSource.loop = true;

        const filter = this.audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 850;

        this.rainGain = this.audioCtx.createGain();
        this.rainGain.gain.value = this.currentMode === 'generative-rain' ? 0.35 : 0.12;

        this.rainSource.connect(filter);
        filter.connect(this.rainGain);
        this.rainGain.connect(this.synthGain);
        this.rainSource.start();
    }

    startVinylNoise() {
        if (!this.audioCtx) return;
        const bufferSize = this.audioCtx.sampleRate * 3;
        const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            // Random vinyl pop/crackle
            if (Math.random() < 0.0006) {
                data[i] = (Math.random() * 2 - 1) * 0.3;
            } else {
                data[i] = (Math.random() * 2 - 1) * 0.005;
            }
        }

        this.vinylSource = this.audioCtx.createBufferSource();
        this.vinylSource.buffer = buffer;
        this.vinylSource.loop = true;

        this.vinylGain = this.audioCtx.createGain();
        this.vinylGain.gain.value = 0.15;

        this.vinylSource.connect(this.vinylGain);
        this.vinylGain.connect(this.synthGain);
        this.vinylSource.start();
    }

    startChordProgression() {
        // Chord progressions (frequencies in Hz):
        // Dmaj9, Bm9, Gmaj7, A6/9
        const chords = [
            [146.83, 185.00, 220.00, 277.18, 329.63], // Dmaj9
            [123.47, 185.00, 220.00, 293.66, 369.99], // Bm9
            [98.00, 146.83, 185.00, 246.94, 293.66],  // Gmaj7
            [110.00, 164.81, 185.00, 246.94, 277.18]  // A6/9
        ];

        let chordIndex = 0;
        const playNextChord = () => {
            if (!this.isPlaying || this.currentMode !== 'generative-chords') return;
            const chord = chords[chordIndex];
            chordIndex = (chordIndex + 1) % chords.length;
            this.playChord(chord, 5.5);
        };

        playNextChord();
        this.synthInterval = setInterval(playNextChord, 6000);
    }

    playChord(frequencies, duration) {
        if (!this.audioCtx || !this.synthGain) return;
        const now = this.audioCtx.currentTime;

        frequencies.forEach((freq, idx) => {
            const osc = this.audioCtx.createOscillator();
            const noteGain = this.audioCtx.createGain();
            const filter = this.audioCtx.createBiquadFilter();

            // Soft warm Rhodes / electric piano shape
            osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, now);

            // Detune for lush analog chorus
            osc.detune.setValueAtTime((Math.random() - 0.5) * 8, now);

            // Lowpass warmth filter
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(650 + idx * 80, now);

            // Envelope: gentle attack, warm sustain, gentle release
            noteGain.gain.setValueAtTime(0.001, now);
            noteGain.gain.exponentialRampToValueAtTime(0.06 / (idx + 1), now + 0.8);
            noteGain.gain.exponentialRampToValueAtTime(0.03 / (idx + 1), now + 3.5);
            noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

            osc.connect(filter);
            filter.connect(noteGain);
            noteGain.connect(this.synthGain);

            osc.start(now);
            osc.stop(now + duration + 0.5);
        });
    }

    // Play a single soft interactive chime (for clicking poem stanzas or photos)
    playChime(noteIndex = 0) {
        if (!this.audioCtx) this.setupAudioContext();
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume();

        const scale = [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25]; // D major pentatonic / diatonic
        const freq = scale[noteIndex % scale.length];
        const now = this.audioCtx.currentTime;

        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        const filter = this.audioCtx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.08, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.gainNode);

        osc.start(now);
        osc.stop(now + 1.8);
    }

    getFrequencyData() {
        if (!this.analyser) return new Uint8Array(32);
        const data = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.getByteFrequencyData(data);
        return data;
    }
}

window.ambientAudio = new AmbientAudioEngine();

