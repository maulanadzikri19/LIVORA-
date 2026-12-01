import React from 'react';

// Import all SVG illustrations directly to ensure bundler (Vite) resolves them reliably
import worldHome from '../../assets/images/world-home-custom.jpg';
import worldSchool from '../../assets/images/world-school-custom.jpg';
import worldNature from '../../assets/illustrations/world-nature.svg';
import worldMarket from '../../assets/illustrations/world-market.svg';
import worldStreet from '../../assets/illustrations/world-street.svg';
import worldHealth from '../../assets/illustrations/world-health.svg';
import avatarBoy from '../../assets/images/character-kiko-boy.jpg';
import avatarGirl from '../../assets/images/character-kiko-girl.jpg';
import illustrationLeaf from '../../assets/illustrations/illustration-leaf.svg';
import soundRain from '../../assets/illustrations/sound-rain.svg';
import soundWave from '../../assets/illustrations/sound-wave.svg';
import itemBag from '../../assets/images/classroom-tas.jpg';
import itemBook from '../../assets/images/classroom-buku.jpg';
import itemPencil from '../../assets/images/classroom-pensil.jpg';
import itemEraser from '../../assets/images/classroom-penghapus.jpg';
import itemDesk from '../../assets/images/classroom-meja.jpg';
import itemChair from '../../assets/images/classroom-kursi.jpg';
import itemPapanTulis from '../../assets/images/classroom-papan-tulis.jpg';
import itemPenggaris from '../../assets/images/classroom-penggaris.jpg';
import itemKotakPensil from '../../assets/images/classroom-kotak-pensil.svg';
import itemJam from '../../assets/images/classroom-jam.jpg';

const ILLUSTRATION_MAP = {
  'world-home': worldHome,
  'world-school': worldSchool,
  'world-nature': worldNature,
  'world-market': worldMarket,
  'world-street': worldStreet,
  'world-health': worldHealth,
  'avatar-child-boy': avatarBoy,
  'avatar-child-girl': avatarGirl,
  'illustration-leaf': illustrationLeaf,
  'sound-rain': soundRain,
  'sound-wave': soundWave,
  'item-bag': itemBag,
  'item-book': itemBook,
  'item-pencil': itemPencil,
  'item-eraser': itemEraser,
  'item-desk': itemDesk,
  'item-chair': itemChair,
  'item-chalkboard': itemPapanTulis,
  'item-ruler': itemPenggaris,
  'item-box': itemKotakPensil,
  'item-clock': itemJam,
};

export default function Illustration({ name, alt = '', size = 48, className = '' }) {
  const src = ILLUSTRATION_MAP[name];

  if (!src) {
    return (
      <div 
        className={`inline-flex items-center justify-center bg-gray-100 rounded-lg text-xs text-gray-400 ${className}`}
        style={{ width: size, height: size }}
        aria-label={alt}
      >
        {alt || name}
      </div>
    );
  }

  const dimensionStyle = typeof size === 'number' ? { width: `${size}px`, height: `${size}px` } : {};
  const isAvatar = typeof name === 'string' && name.startsWith('avatar-');
  const fitClass = isAvatar ? 'object-cover object-center scale-110' : 'object-contain';

  return (
    <img
      src={src}
      alt={alt}
      className={`inline-block select-none ${fitClass} ${className}`}
      style={dimensionStyle}
      loading="lazy"
      draggable={false}
    />
  );
}
