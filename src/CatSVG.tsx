import React from "react";

export const CatSVG: React.FC<{ blinkProgress: number }> = ({ blinkProgress }) => {
  const eyeScaleY = blinkProgress < 0.5 ? 1 - blinkProgress * 2 : (blinkProgress - 0.5) * 2;

  return (
    <svg width="110" height="110" viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg">
      {/* Tail */}
      <path
        d="M 65 82 Q 90 72 88 55 Q 86 42 78 44"
        stroke="#e07b39"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Body */}
      <ellipse cx="52" cy="75" rx="26" ry="22" fill="#f4a261" />
      {/* Head */}
      <circle cx="52" cy="46" r="22" fill="#f4a261" />
      {/* Left ear */}
      <polygon points="34,30 28,12 44,26" fill="#f4a261" />
      <polygon points="35,28 31,17 42,25" fill="#ff8a80" />
      {/* Right ear */}
      <polygon points="70,30 76,12 60,26" fill="#f4a261" />
      <polygon points="69,28 73,17 62,25" fill="#ff8a80" />
      {/* Face base */}
      <ellipse cx="52" cy="50" rx="13" ry="11" fill="#ffd7b0" />
      {/* Eyes */}
      <ellipse cx="44" cy="42" rx="5" ry={6 * eyeScaleY} fill="white" />
      <ellipse cx="60" cy="42" rx="5" ry={6 * eyeScaleY} fill="white" />
      <circle cx="45" cy="43" r={3.5 * eyeScaleY} fill="#333" />
      <circle cx="61" cy="43" r={3.5 * eyeScaleY} fill="#333" />
      <circle cx="46.5" cy="41.5" r={1.2 * eyeScaleY} fill="white" />
      <circle cx="62.5" cy="41.5" r={1.2 * eyeScaleY} fill="white" />
      {/* Nose */}
      <polygon points="52,51 49,54 55,54" fill="#ff8fab" />
      {/* Mouth */}
      <path
        d="M49,54 Q52,58 55,54"
        stroke="#e07b39"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Whiskers left */}
      <line x1="30" y1="51" x2="46" y2="53" stroke="#d4906a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="30" y1="55" x2="46" y2="55" stroke="#d4906a" strokeWidth="1.5" strokeLinecap="round" />
      {/* Whiskers right */}
      <line x1="58" y1="53" x2="74" y2="51" stroke="#d4906a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="58" y1="55" x2="74" y2="55" stroke="#d4906a" strokeWidth="1.5" strokeLinecap="round" />
      {/* Front paws */}
      <ellipse cx="38" cy="94" rx="9" ry="7" fill="#f4a261" />
      <ellipse cx="66" cy="94" rx="9" ry="7" fill="#f4a261" />
      {/* Paw toes */}
      <circle cx="34" cy="97" r="3" fill="#ffd7b0" />
      <circle cx="38" cy="99" r="3" fill="#ffd7b0" />
      <circle cx="42" cy="97" r="3" fill="#ffd7b0" />
      <circle cx="62" cy="97" r="3" fill="#ffd7b0" />
      <circle cx="66" cy="99" r="3" fill="#ffd7b0" />
      <circle cx="70" cy="97" r="3" fill="#ffd7b0" />
      {/* Blush */}
      <ellipse cx="38" cy="49" rx="6" ry="3.5" fill="#ffb3b3" opacity={0.5} />
      <ellipse cx="66" cy="49" rx="6" ry="3.5" fill="#ffb3b3" opacity={0.5} />
    </svg>
  );
};
