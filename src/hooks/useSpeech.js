import { useCallback, useEffect, useRef, useState } from 'react';

// Variabel referensi global untuk mencegah bug Garbage Collection di Chrome/Edge
let globalActiveUtterance = null;
let sharedAudioCtx = null;

// Fungsi audio sintetis lembut (Earcon/Chime) menggunakan Web Audio API
// Memberikan respon audio instan (0 ms) sebelum suara Text-to-Speech berbunyi
export function playChime(freq = 587.33, type = 'sine') {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioContextClass();
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume();
    }

    const osc = sharedAudioCtx.createOscillator();
    const gain = sharedAudioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, sharedAudioCtx.currentTime);

    // Envelope lembut: tidak mengagetkan anak sensorik
    gain.gain.setValueAtTime(0.01, sharedAudioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, sharedAudioCtx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, sharedAudioCtx.currentTime + 0.32);

    osc.connect(gain);
    gain.connect(sharedAudioCtx.destination);

    osc.start();
    osc.stop(sharedAudioCtx.currentTime + 0.33);
  } catch (err) {
    // Abaikan error Web Audio jika diblokir peramban
  }
}

export function useSpeech() {
  const [isSupported, setSupported] = useState(false);
  const [isSpeaking, setSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }
    setSupported(true);

    const loadVoices = () => {
      try {
        const v = window.speechSynthesis.getVoices();
        if (v && v.length > 0) {
          setVoices(v);
        }
      } catch (err) {}
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const speak = useCallback((text, options = {}) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
      return false;
    }

    // Bunyikan nada lembut instan saat tombol disentuh
    if (options.chime !== false) {
      playChime(options.chimeFreq || 587.33);
    }

    // Bangunkan speech synthesis jika sedang tertidur/paused di Windows Chromium
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.cancel();
    } catch (e) {}

    if (timerRef.current) clearTimeout(timerRef.current);

    // Jeda 45ms sangat penting di Chrome agar cancel() selesai membersihkan antrean audio
    timerRef.current = setTimeout(() => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'id-ID';
        utterance.rate = options.rate !== undefined ? options.rate : 0.88;
        utterance.pitch = options.pitch !== undefined ? options.pitch : 1.02;
        utterance.volume = options.volume !== undefined ? options.volume : 1;

        // Cari suara bahasa Indonesia terbaik
        const availableVoices = window.speechSynthesis.getVoices() || voices;
        const idVoice = availableVoices.find(
          (v) => v.lang === 'id-ID' || v.lang.startsWith('id') || v.name.toLowerCase().includes('indonesia')
        );

        if (idVoice) {
          utterance.voice = idVoice;
        }

        utterance.onstart = () => {
          setSpeaking(true);
        };
        utterance.onend = () => {
          setSpeaking(false);
          globalActiveUtterance = null;
        };
        utterance.onerror = () => {
          setSpeaking(false);
          globalActiveUtterance = null;
        };

        // Simpan referensi ke variabel modul agar tidak dibersihkan oleh Garbage Collector Chrome
        globalActiveUtterance = utterance;

        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        window.speechSynthesis.speak(utterance);
      } catch (err) {
        setSpeaking(false);
      }
    }, 45);

    return true;
  }, [voices]);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.speechSynthesis.cancel();
      setSpeaking(false);
      globalActiveUtterance = null;
    }
  }, []);

  return { isSupported, isSpeaking, speak, stop, voices };
}
