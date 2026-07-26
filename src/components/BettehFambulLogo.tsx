export function BettehFambulLogo() {
  return (
    <div className="flex flex-col items-center justify-center select-none">
      {/* Logo graphic */}
      <div className="relative w-[420px] h-[300px]">
        <svg
          viewBox="0 0 420 300"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="glowYellow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glowBlue" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glowOrange" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glowWhite" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="55%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>

          {/* Sun with glow */}
          <g filter="url(#glowYellow)">
            <circle cx="95" cy="70" r="26" fill="#fbbf24" />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x1 = 95 + Math.cos(angle) * 32;
              const y1 = 70 + Math.sin(angle) * 32;
              const x2 = 95 + Math.cos(angle) * 46;
              const y2 = 70 + Math.sin(angle) * 46;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#fbbf24"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              );
            })}
          </g>

          {/* Birds with glow */}
          <g filter="url(#glowBlue)" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round">
            <path d="M 300 55 Q 310 40 320 55 Q 330 40 340 55" />
            <path d="M 325 75 Q 333 63 341 75 Q 349 63 357 75" />
          </g>

          {/* Roof */}
          <path
            d="M 70 120 Q 210 80 350 120 L 350 132 Q 210 92 70 132 Z"
            fill="#4a4a4a"
            stroke="#5a5a5a"
            strokeWidth="1"
          />

          {/* Family figures */}
          <g filter="url(#glowBlue)">
            {/* Male figure - blue */}
            <circle cx="155" cy="150" r="13" fill="#3b82f6" />
            <path
              d="M 155 163 L 155 205 M 155 175 L 138 190 M 155 175 L 172 190 M 155 205 L 142 235 M 155 205 L 168 235"
              stroke="#3b82f6"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          <g filter="url(#glowWhite)">
            {/* Child figure - white */}
            <circle cx="210" cy="160" r="10" fill="#f3f4f6" />
            <path
              d="M 210 170 L 210 205 M 210 180 L 197 193 M 210 180 L 223 193 M 210 205 L 200 230 M 210 205 L 220 230"
              stroke="#f3f4f6"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          <g filter="url(#glowOrange)">
            {/* Female figure - orange */}
            <circle cx="265" cy="150" r="13" fill="#f97316" />
            <path
              d="M 265 163 L 265 205 M 265 175 L 248 190 M 265 175 L 282 190 M 265 205 L 252 235 M 265 205 L 278 235"
              stroke="#f97316"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Holding hands lines */}
          <line x1="172" y1="190" x2="197" y2="193" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
          <line x1="223" y1="193" x2="248" y2="190" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />

          {/* Wave/base */}
          <g filter="url(#glowBlue)">
            <path
              d="M 60 260 Q 150 240 210 250 Q 290 262 360 245"
              stroke="url(#waveGrad)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Main organization name */}
      <h1
        className="font-serif text-5xl font-bold text-blue-500 mt-2 tracking-wide"
        style={{
          textShadow:
            "0 0 12px rgba(59,130,246,0.7), 0 0 24px rgba(59,130,246,0.4)",
        }}
      >
        Betteh Fambul
      </h1>

      {/* Subtitle with flanking lines */}
      <div className="flex items-center gap-3 mt-3">
        <div
          className="h-0.5 w-12 bg-orange-500"
          style={{ boxShadow: "0 0 6px rgba(249,115,22,0.6)" }}
        />
        <span
          className="font-sans text-lg font-bold tracking-[0.4em] text-orange-500"
          style={{ textShadow: "0 0 8px rgba(249,115,22,0.5)" }}
        >
          INITIATIVE
        </span>
        <div
          className="h-0.5 w-12 bg-orange-500"
          style={{ boxShadow: "0 0 6px rgba(249,115,22,0.6)" }}
        />
      </div>

      {/* Tagline */}
      <p
        className="font-serif italic text-xl text-white mt-3"
        style={{
          textShadow:
            "0 0 10px rgba(255,255,255,0.6), 0 0 20px rgba(251,191,36,0.3), 1px 1px 2px rgba(0,0,0,0.5)",
        }}
      >
        "We All Na One"
      </p>
    </div>
  );
}