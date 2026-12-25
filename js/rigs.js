/**
 * HewanKu - Museum-Grade Articulated Multi-Part SVG Rigs (All 10 Species)
 * Setiap model dirancang bergaya buku ensiklopedia alam dengan gradien berlapis,
 * urat sayap halus, sendi kaki realistis, cakar kecil, pantulan mata, dan bayangan lembut.
 * Semua sendi dipisahkan dalam `<g data-part="...">` agar GSAP menggerakkannya dengan mulus.
 */

export function createCreatureRig(animalId) {
  switch (animalId) {
    case 'belalang':
      return grasshopperRig();
    case 'capung':
      return dragonflyRig();
    case 'semut':
      return antRig();
    case 'lebah':
      return beeRig();
    case 'katak':
      return frogRig();
    case 'kunang':
      return fireflyRig();
    case 'cacing':
      return wormRig();
    case 'kaki-seribu':
      return millipedeRig();
    case 'kepik':
      return ladybugRig();
    case 'kupu-kupu':
      return butterflyRig();
    default:
      return grasshopperRig();
  }
}

function grasshopperRig() {
  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Belalang hijau bergerak realistis tampak atas">
    <defs>
      <linearGradient id="gh-thorax" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#c9e84c"/>
        <stop offset="48%" stop-color="#98c92b"/>
        <stop offset="100%" stop-color="#5d8c1b"/>
      </linearGradient>
      <linearGradient id="gh-wing-l" x1="0%" y1="15%" x2="100%" y2="85%">
        <stop offset="0%" stop-color="#d4eb56"/>
        <stop offset="40%" stop-color="#a8d130"/>
        <stop offset="82%" stop-color="#7fa924"/>
        <stop offset="100%" stop-color="#a69f3b"/>
      </linearGradient>
      <linearGradient id="gh-wing-r" x1="0%" y1="85%" x2="100%" y2="15%">
        <stop offset="0%" stop-color="#c6e042"/>
        <stop offset="45%" stop-color="#92bd28"/>
        <stop offset="84%" stop-color="#69931d"/>
        <stop offset="100%" stop-color="#8c8630"/>
      </linearGradient>
      <linearGradient id="gh-femur" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#d3ed52"/>
        <stop offset="42%" stop-color="#9dc929"/>
        <stop offset="82%" stop-color="#648f1c"/>
        <stop offset="100%" stop-color="#4e7117"/>
      </linearGradient>
      <linearGradient id="gh-tibia" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#86b329"/>
        <stop offset="65%" stop-color="#62891c"/>
        <stop offset="100%" stop-color="#7d6e2e"/>
      </linearGradient>
      <radialGradient id="gh-eye" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#a17042"/>
        <stop offset="52%" stop-color="#5d3b1e"/>
        <stop offset="100%" stop-color="#2c1a0b"/>
      </radialGradient>
      <filter id="gh-soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="10"/>
      </filter>
    </defs>

    <ellipse data-part="shadow" cx="218" cy="242" rx="108" ry="62" transform="rotate(-140 218 242)" fill="rgba(25, 52, 34, 0.13)" filter="url(#gh-soft-shadow)"/>

    <g data-part="actor">
      <g transform="translate(216, 214) rotate(-132)">
        <g data-part="front-leg-r" transform="translate(52, 14)">
          <path d="M0,0 C14,10 28,22 36,34 L42,50" fill="none" stroke="#8ab529" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0,0 C14,10 28,22 36,34" fill="none" stroke="#cbe657" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
          <path d="M42,50 L50,60 M42,50 L44,62" fill="none" stroke="#648322" stroke-width="2" stroke-linecap="round"/>
          <circle cx="36" cy="34" r="2.6" fill="#6b8f20"/>
        </g>

        <g data-part="front-leg-l" transform="translate(52, -14)">
          <path d="M0,0 C14,-10 28,-22 36,-34 L42,-50" fill="none" stroke="#8ab529" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0,0 C14,-10 28,-22 36,-34" fill="none" stroke="#cbe657" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
          <path d="M42,-50 L50,-60 M42,-50 L44,-62" fill="none" stroke="#648322" stroke-width="2" stroke-linecap="round"/>
          <circle cx="36" cy="-34" r="2.6" fill="#6b8f20"/>
        </g>

        <g data-part="mid-leg-r" transform="translate(26, 17)">
          <path d="M0,0 C4,18 6,36 0,52 L-14,72" fill="none" stroke="#7da824" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0,0 C4,18 6,36 0,52" fill="none" stroke="#c7e251" stroke-width="1.7" stroke-linecap="round" opacity="0.65"/>
          <path d="M-14,72 L-22,82 M-14,72 L-12,84" fill="none" stroke="#5d7d1f" stroke-width="2" stroke-linecap="round"/>
          <circle cx="0" cy="52" r="2.8" fill="#5e831a"/>
        </g>

        <g data-part="mid-leg-l" transform="translate(26, -17)">
          <path d="M0,0 C4,-18 6,-36 0,-52 L-14,-72" fill="none" stroke="#7da824" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0,0 C4,-18 6,-36 0,-52" fill="none" stroke="#c7e251" stroke-width="1.7" stroke-linecap="round" opacity="0.65"/>
          <path d="M-14,-72 L-22,-82 M-14,-72 L-12,-84" fill="none" stroke="#5d7d1f" stroke-width="2" stroke-linecap="round"/>
          <circle cx="0" cy="-52" r="2.8" fill="#5e831a"/>
        </g>

        <g data-part="hind-leg-l" transform="translate(-4, -18)">
          <path d="M6,2 C-8,-20 -28,-46 -56,-60 C-66,-65 -72,-57 -66,-48 C-52,-28 -28,-4 -2,10 Z" fill="url(#gh-femur)" stroke="#486a17" stroke-width="1.4"/>
          <g stroke="rgba(72, 106, 23, 0.42)" stroke-width="1.3" fill="none" stroke-linecap="round">
            <path d="M-12,-8 L-14,-20 M-22,-16 L-26,-28 M-34,-26 L-38,-38 M-46,-36 L-50,-47 M-56,-46 L-59,-54"/>
          </g>
          <path d="M-2,-4 C-20,-24 -40,-44 -58,-54" stroke="#e4f584" stroke-width="2.1" stroke-linecap="round" opacity="0.72"/>
          <circle cx="-63" cy="-55" r="5" fill="#63871c" stroke="#3f5913" stroke-width="1.2"/>
          <g data-part="hind-tibia-l" transform="translate(-63, -55)">
            <path d="M0,0 C18,-22 36,-42 52,-60" fill="none" stroke="url(#gh-tibia)" stroke-width="4.4" stroke-linecap="round"/>
            <g stroke="#3e5614" stroke-width="1.4" stroke-linecap="round">
              <path d="M12,-14 L18,-13 M19,-22 L25,-21 M27,-31 L33,-30 M35,-40 L41,-39 M43,-49 L49,-48"/>
            </g>
            <path d="M52,-60 L64,-68 L70,-64 M64,-68 L62,-76" fill="none" stroke="#6d6428" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </g>

        <g data-part="hind-leg-r" transform="translate(-4, 18)">
          <path d="M6,-2 C-8,20 -28,46 -56,60 C-66,65 -72,57 -66,48 C-52,28 -28,4 -2,-10 Z" fill="url(#gh-femur)" stroke="#486a17" stroke-width="1.4"/>
          <g stroke="rgba(72, 106, 23, 0.42)" stroke-width="1.3" fill="none" stroke-linecap="round">
            <path d="M-12,8 L-14,20 M-22,16 L-26,28 M-34,26 L-38,38 M-46,36 L-50,47 M-56,46 L-59,54"/>
          </g>
          <path d="M-2,4 C-20,24 -40,44 -58,54" stroke="#e4f584" stroke-width="2.1" stroke-linecap="round" opacity="0.72"/>
          <circle cx="-63" cy="55" r="5" fill="#63871c" stroke="#3f5913" stroke-width="1.2"/>
          <g data-part="hind-tibia-r" transform="translate(-63, 55)">
            <path d="M0,0 C18,22 36,42 52,60" fill="none" stroke="url(#gh-tibia)" stroke-width="4.4" stroke-linecap="round"/>
            <g stroke="#3e5614" stroke-width="1.4" stroke-linecap="round">
              <path d="M12,14 L18,13 M19,22 L25,21 M27,31 L33,30 M35,40 L41,39 M43,49 L49,48"/>
            </g>
            <path d="M52,60 L64,68 L70,64 M64,68 L62,76" fill="none" stroke="#6d6428" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </g>

        <g data-part="abdomen">
          <path d="M14,-18 C-26,-21 -86,-16 -124,-2 C-128,0 -128,0 -124,2 C-86,16 -26,21 14,18 Z" fill="#82ae26" stroke="#486a17" stroke-width="1.2"/>
          <g stroke="rgba(62, 92, 18, 0.3)" stroke-width="1.1">
            <line x1="-22" y1="-16" x2="-22" y2="16"/>
            <line x1="-42" y1="-14" x2="-42" y2="14"/>
            <line x1="-62" y1="-12" x2="-62" y2="12"/>
            <line x1="-82" y1="-9" x2="-82" y2="9"/>
          </g>
        </g>

        <g data-part="wing-l" transform="translate(22, -2)">
          <path d="M0,0 C-36,-18 -96,-19 -146,-2 C-120,7 -56,11 0,3 Z" fill="url(#gh-wing-l)" stroke="#4e7218" stroke-width="1.1"/>
          <g stroke="rgba(232, 248, 160, 0.65)" stroke-width="1" fill="none">
            <path d="M-8,-2 C-48,-12 -96,-11 -132,-3"/>
            <path d="M-12,0 C-52,-5 -98,-4 -138,-1"/>
          </g>
          <g stroke="rgba(74, 108, 22, 0.28)" stroke-width="0.8">
            <line x1="-34" y1="-9" x2="-38" y2="2"/>
            <line x1="-58" y1="-11" x2="-62" y2="3"/>
            <line x1="-82" y1="-10" x2="-86" y2="3"/>
            <line x1="-106" y1="-7" x2="-110" y2="2"/>
          </g>
        </g>

        <g data-part="wing-r" transform="translate(22, 2)">
          <path d="M0,0 C-36,18 -96,19 -146,2 C-120,-7 -56,-11 0,-3 Z" fill="url(#gh-wing-r)" stroke="#4e7218" stroke-width="1.1"/>
          <g stroke="rgba(220, 240, 145, 0.55)" stroke-width="1" fill="none">
            <path d="M-8,2 C-48,12 -96,11 -132,3"/>
            <path d="M-12,0 C-52,5 -98,4 -138,1"/>
          </g>
          <g stroke="rgba(74, 108, 22, 0.28)" stroke-width="0.8">
            <line x1="-34" y1="9" x2="-38" y2="-2"/>
            <line x1="-58" y1="11" x2="-62" y2="-3"/>
            <line x1="-82" y1="10" x2="-86" y2="-3"/>
            <line x1="-106" y1="7" x2="-110" y2="-2"/>
          </g>
        </g>

        <path d="M16,-22 C36,-24 58,-19 66,0 C58,19 36,24 16,22 C8,15 8,-15 16,-22 Z" fill="url(#gh-thorax)" stroke="#486a17" stroke-width="1.35"/>
        <line x1="12" y1="0" x2="64" y2="0" stroke="rgba(232, 248, 160, 0.72)" stroke-width="2" stroke-linecap="round"/>
        <path d="M30,-20 C33,-8 33,8 30,20 M46,-17 C49,-7 49,7 46,17" stroke="rgba(64, 96, 18, 0.28)" stroke-width="1.1" fill="none"/>

        <g data-part="head" transform="translate(68, 0)">
          <path data-part="ant-l" d="M16,-7 C38,-18 68,-28 96,-34" fill="none" stroke="#768e29" stroke-width="2" stroke-linecap="round"/>
          <path data-part="ant-r" d="M16,7 C38,18 68,28 96,34" fill="none" stroke="#768e29" stroke-width="2" stroke-linecap="round"/>
          <path d="M-2,-17 C16,-19 30,-11 32,0 C30,11 16,19 -2,17 C-8,10 -8,-10 -2,-17 Z" fill="url(#gh-thorax)" stroke="#486a17" stroke-width="1.35"/>
          <line x1="0" y1="0" x2="26" y2="0" stroke="rgba(236, 250, 170, 0.65)" stroke-width="1.6" stroke-linecap="round"/>
          <ellipse cx="10" cy="-14" rx="7.2" ry="8.8" transform="rotate(-14 10 -14)" fill="url(#gh-eye)" stroke="#2c1a0b" stroke-width="0.9"/>
          <ellipse cx="10" cy="14" rx="7.2" ry="8.8" transform="rotate(14 10 14)" fill="url(#gh-eye)" stroke="#2c1a0b" stroke-width="0.9"/>
          <circle cx="12" cy="-16.5" r="2.1" fill="rgba(255,255,255,0.72)"/>
          <circle cx="12" cy="11.5" r="2.1" fill="rgba(255,255,255,0.72)"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function dragonflyRig() {
  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Capung biru kehijauan mengepak sayap dan terbang keluar layar">
    <defs>
      <linearGradient id="df-body" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#0b4642"/>
        <stop offset="32%" stop-color="#0f766e"/>
        <stop offset="56%" stop-color="#14b8a6"/>
        <stop offset="76%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#0b3b38"/>
      </linearGradient>
      <linearGradient id="df-thorax" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#34d399"/>
        <stop offset="48%" stop-color="#0f766e"/>
        <stop offset="100%" stop-color="#093836"/>
      </linearGradient>
      <linearGradient id="df-wing" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f0f9ff" stop-opacity="0.72"/>
        <stop offset="38%" stop-color="#bae6fd" stop-opacity="0.38"/>
        <stop offset="78%" stop-color="#99f6e4" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#fef3c7" stop-opacity="0.28"/>
      </linearGradient>
      <radialGradient id="df-eye" cx="35%" cy="28%" r="68%">
        <stop offset="0%" stop-color="#bae6fd"/>
        <stop offset="38%" stop-color="#0ea5e9"/>
        <stop offset="78%" stop-color="#0369a1"/>
        <stop offset="100%" stop-color="#082f49"/>
      </radialGradient>
      <filter id="df-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="9"/>
      </filter>
    </defs>

    <ellipse data-part="shadow" cx="212" cy="242" rx="112" ry="44" transform="rotate(-42 212 242)" fill="rgba(20,38,28,0.11)" filter="url(#df-blur)"/>

    <g data-part="actor">
      <g transform="translate(210, 206) rotate(-42)">
        <!-- Fine spiny legs -->
        <g stroke="#0e3b38" stroke-width="1.9" stroke-linecap="round" fill="none" opacity="0.88">
          <path d="M16,-10 L28,-22 L42,-26 M24,-18 L28,-14"/>
          <path d="M16,10 L28,22 L42,26 M24,18 L28,14"/>
          <path d="M4,-12 L10,-28 L20,-36 M8,-22 L14,-20"/>
          <path d="M4,12 L10,28 L20,36 M8,22 L14,20"/>
          <path d="M-8,-10 L-12,-24 L-8,-34"/>
          <path d="M-8,10 L-12,24 L-8,34"/>
        </g>

        <!-- Hind Wing Left with fine vein mesh -->
        <g data-part="wing-bl" transform="translate(-8, -8)">
          <path d="M0,0 C-18,-48 -24,-108 -10,-146 C-2,-165 14,-158 18,-132 C24,-92 14,-44 4,0 Z" fill="url(#df-wing)" stroke="rgba(15,118,110,0.68)" stroke-width="1.15"/>
          <g stroke="rgba(15,118,110,0.28)" stroke-width="0.7" fill="none">
            <path d="M0,-8 C-6,-56 -8,-102 -2,-148"/>
            <path d="M3,-14 C5,-58 8,-102 10,-138"/>
            <path d="M-1,-32 L14,-35 M-2,-52 L16,-55 M-4,-72 L16,-76 M-4,-94 L15,-98 M-4,-116 L13,-120 M-2,-134 L11,-136"/>
          </g>
          <path d="M-3,-139 L7,-138 L8,-134 L-4,-134 Z" fill="#1e293b" opacity="0.82"/>
        </g>

        <!-- Hind Wing Right -->
        <g data-part="wing-br" transform="translate(-8, 8)">
          <path d="M0,0 C-18,48 -24,108 -10,146 C-2,165 14,158 18,132 C24,92 14,44 4,0 Z" fill="url(#df-wing)" stroke="rgba(15,118,110,0.68)" stroke-width="1.15"/>
          <g stroke="rgba(15,118,110,0.28)" stroke-width="0.7" fill="none">
            <path d="M0,8 C-6,56 -8,102 -2,148"/>
            <path d="M3,14 C5,58 8,102 10,138"/>
            <path d="M-1,32 L14,35 M-2,52 L16,55 M-4,72 L16,76 M-4,94 L15,98 M-4,116 L13,120 M-2,134 L11,136"/>
          </g>
          <path d="M-3,139 L7,138 L8,134 L-4,134 Z" fill="#1e293b" opacity="0.82"/>
        </g>

        <!-- Fore Wing Left -->
        <g data-part="wing-fl" transform="translate(10, -8)">
          <path d="M0,0 C8,-54 14,-118 28,-156 C36,-172 50,-164 49,-138 C46,-96 28,-44 8,0 Z" fill="url(#df-wing)" stroke="rgba(15,118,110,0.74)" stroke-width="1.2"/>
          <g stroke="rgba(15,118,110,0.3)" stroke-width="0.7" fill="none">
            <path d="M4,-8 C18,-62 28,-108 36,-156"/>
            <path d="M8,-16 C22,-64 34,-108 42,-142"/>
            <path d="M10,-36 L26,-38 M14,-56 L32,-59 M18,-78 L36,-81 M22,-100 L40,-102 M26,-122 L42,-124 M30,-140 L42,-142"/>
          </g>
          <path d="M29,-149 L40,-148 L41,-143 L28,-144 Z" fill="#0f172a" opacity="0.84"/>
        </g>

        <!-- Fore Wing Right -->
        <g data-part="wing-fr" transform="translate(10, 8)">
          <path d="M0,0 C8,54 14,118 28,156 C36,172 50,164 49,138 C46,96 28,44 8,0 Z" fill="url(#df-wing)" stroke="rgba(15,118,110,0.74)" stroke-width="1.2"/>
          <g stroke="rgba(15,118,110,0.3)" stroke-width="0.7" fill="none">
            <path d="M4,8 C18,62 28,108 36,156"/>
            <path d="M8,16 C22,64 34,108 42,142"/>
            <path d="M10,36 L26,38 M14,56 L32,59 M18,78 L36,81 M22,100 L40,102 M26,122 L42,124 M30,140 L42,142"/>
          </g>
          <path d="M29,149 L40,148 L41,143 L28,144 Z" fill="#0f172a" opacity="0.84"/>
        </g>

        <!-- Slender banded Abdomen with terminal appendages -->
        <g data-part="abdomen">
          <path d="M-8,-6.5 L-138,-3.8 C-146,-3 -146,3 -138,3.8 L-8,6.5 Z" fill="url(#df-body)" stroke="#093836" stroke-width="1.1"/>
          <line x1="-12" y1="-2" x2="-136" y2="-1" stroke="rgba(224,242,254,0.42)" stroke-width="1.2"/>
          <g stroke="#08302e" stroke-width="1.6" opacity="0.68">
            <line x1="-26" y1="-6" x2="-26" y2="6"/>
            <line x1="-46" y1="-5.5" x2="-46" y2="5.5"/>
            <line x1="-66" y1="-5" x2="-66" y2="5"/>
            <line x1="-86" y1="-4.5" x2="-86" y2="4.5"/>
            <line x1="-106" y1="-4" x2="-106" y2="4"/>
            <line x1="-124" y1="-3.8" x2="-124" y2="3.8"/>
          </g>
          <rect x="-134" y="-4" width="14" height="8" rx="1.8" fill="#38bdf8"/>
          <path d="M-142,-2.2 L-149,-4 M-142,2.2 L-149,4" stroke="#08302e" stroke-width="1.5" stroke-linecap="round"/>
        </g>

        <!-- Sculpted Thorax -->
        <ellipse cx="8" cy="0" rx="22" ry="13.5" fill="url(#df-thorax)" stroke="#093836" stroke-width="1.25"/>
        <path d="M-4,-8 C4,-11 16,-11 22,-4 M-4,8 C4,11 16,11 22,4" stroke="rgba(167,243,208,0.48)" stroke-width="1.5" fill="none" stroke-linecap="round"/>

        <!-- Head & large glossy compound eyes -->
        <g data-part="head" transform="translate(34, 0)">
          <circle cx="0" cy="0" r="10.5" fill="#0f5f59"/>
          <ellipse cx="2" cy="-10" rx="10" ry="9.5" fill="url(#df-eye)" stroke="#082f49" stroke-width="1"/>
          <ellipse cx="2" cy="10" rx="10" ry="9.5" fill="url(#df-eye)" stroke="#082f49" stroke-width="1"/>
          <circle cx="4.5" cy="-12.5" r="2.8" fill="rgba(255,255,255,0.74)"/>
          <circle cx="4.5" cy="7.5" r="2.8" fill="rgba(255,255,255,0.74)"/>
          <circle cx="0" cy="-6" r="1.2" fill="rgba(255,255,255,0.45)"/>
          <circle cx="0" cy="13" r="1.2" fill="rgba(255,255,255,0.45)"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function antRig() {
  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Semut rangrang menggerakkan kaki dan berjalan berkoloni">
    <defs>
      <radialGradient id="ant-gaster" cx="38%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#f6b26b"/>
        <stop offset="46%" stop-color="#c95b1e"/>
        <stop offset="86%" stop-color="#7f2b0d"/>
        <stop offset="100%" stop-color="#4d1806"/>
      </radialGradient>
      <linearGradient id="ant-leg-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#9e3f14"/>
        <stop offset="100%" stop-color="#cf6f2b"/>
      </linearGradient>
      <filter id="ant-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
    </defs>

    <ellipse data-part="shadow" cx="212" cy="236" rx="88" ry="46" transform="rotate(-28 212 236)" fill="rgba(23,40,32,0.14)" filter="url(#ant-blur)"/>

    <g data-part="actor">
      <g transform="translate(210, 210) rotate(-30)">
        <!-- Tripod A legs -->
        <g data-part="leg-fl" transform="translate(26, -12)">
          <path d="M0,0 L20,-32 L46,-42 L56,-40" fill="none" stroke="url(#ant-leg-grad)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M56,-40 L63,-44 M56,-40 L62,-36" stroke="#5c1f0a" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        <g data-part="leg-mr" transform="translate(2, 12)">
          <path d="M0,0 L-6,40 L-22,68 L-30,74" fill="none" stroke="url(#ant-leg-grad)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-30,74 L-38,76 M-30,74 L-32,82" stroke="#5c1f0a" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        <g data-part="leg-bl" transform="translate(-18, -11)">
          <path d="M0,0 L-28,-38 L-64,-54 L-76,-52" fill="none" stroke="url(#ant-leg-grad)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-76,-52 L-84,-56 M-76,-52 L-82,-46" stroke="#5c1f0a" stroke-width="1.6" stroke-linecap="round"/>
        </g>

        <!-- Tripod B legs -->
        <g data-part="leg-fr" transform="translate(26, 12)">
          <path d="M0,0 L20,32 L46,42 L56,40" fill="none" stroke="url(#ant-leg-grad)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M56,40 L63,44 M56,40 L62,36" stroke="#5c1f0a" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        <g data-part="leg-ml" transform="translate(2, -12)">
          <path d="M0,0 L-6,-40 L-22,-68 L-30,-74" fill="none" stroke="url(#ant-leg-grad)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-30,-74 L-38,-76 M-30,-74 L-32,-82" stroke="#5c1f0a" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        <g data-part="leg-br" transform="translate(-18, 11)">
          <path d="M0,0 L-28,38 L-64,54 L-76,52" fill="none" stroke="url(#ant-leg-grad)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-76,52 L-84,56 M-76,52 L-82,46" stroke="#5c1f0a" stroke-width="1.6" stroke-linecap="round"/>
        </g>

        <!-- Abdomen (gaster) with glossy tergite bands -->
        <g data-part="abdomen" transform="translate(-62, 0)">
          <ellipse cx="0" cy="0" rx="38" ry="26" fill="url(#ant-gaster)" stroke="#5c1f0a" stroke-width="1.35"/>
          <path d="M-12,-24 C-16,-8 -16,8 -12,24 M10,-24 C6,-8 6,8 10,24" stroke="rgba(77,24,6,0.38)" stroke-width="1.2" fill="none"/>
          <ellipse cx="-8" cy="-10" rx="19" ry="7" transform="rotate(-10 -8 -10)" fill="rgba(255,237,213,0.42)"/>
        </g>

        <!-- Petiole node -->
        <ellipse cx="-21" cy="0" rx="7.5" ry="6" fill="#a84316" stroke="#5c1f0a" stroke-width="1.1"/>

        <!-- Sculpted Thorax -->
        <path d="M-14,-11 C-2,-17 16,-15 28,-8 C34,-4 34,4 28,8 C16,15 -2,17 -14,11 C-19,5 -19,-5 -14,-11 Z" fill="url(#ant-gaster)" stroke="#5c1f0a" stroke-width="1.35"/>
        <ellipse cx="6" cy="-5" rx="14" ry="4" fill="rgba(255,237,213,0.34)"/>

        <!-- Head + serrated mandibles + elbowed antennae -->
        <g data-part="head" transform="translate(54, 0)">
          <path data-part="mand-l" d="M18,-6 C28,-13 38,-11 40,-3 L32,-6 L26,-2 Z" fill="#6b230c" stroke="#3b1104" stroke-width="0.9"/>
          <path data-part="mand-r" d="M18,6 C28,13 38,11 40,3 L32,6 L26,2 Z" fill="#6b230c" stroke="#3b1104" stroke-width="0.9"/>
          <path data-part="ant-l" d="M16,-10 L42,-32 L68,-44" fill="none" stroke="#8a3512" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <path data-part="ant-r" d="M16,10 L42,32 L68,44" fill="none" stroke="#8a3512" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-18,-12 C-4,-20 14,-19 22,-8 C26,0 26,0 22,8 C14,19 -4,20 -18,12 C-22,5 -22,-5 -18,-12 Z" fill="url(#ant-gaster)" stroke="#5c1f0a" stroke-width="1.35"/>
          <ellipse cx="4" cy="-6" rx="10" ry="4.5" fill="rgba(255,237,213,0.32)"/>
          <ellipse cx="9" cy="-12" rx="4.4" ry="5.2" fill="#18120e"/>
          <ellipse cx="9" cy="12" rx="4.4" ry="5.2" fill="#18120e"/>
          <circle cx="10.4" cy="-13.6" r="1.4" fill="rgba(255,255,255,0.7)"/>
          <circle cx="10.4" cy="10.4" r="1.4" fill="rgba(255,255,255,0.7)"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function beeRig() {
  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Lebah madu mengepakkan sayap dan menari angka delapan">
    <defs>
      <radialGradient id="bee-fur" cx="40%" cy="28%" r="70%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="48%" stop-color="#d97706"/>
        <stop offset="100%" stop-color="#78350f"/>
      </radialGradient>
      <radialGradient id="bee-thorax" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#e7b863"/>
        <stop offset="58%" stop-color="#854d0e"/>
        <stop offset="100%" stop-color="#3b230a"/>
      </radialGradient>
      <linearGradient id="bee-wing" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.88"/>
        <stop offset="55%" stop-color="#fef3c7" stop-opacity="0.44"/>
        <stop offset="100%" stop-color="#cbd5e1" stop-opacity="0.28"/>
      </linearGradient>
      <filter id="bee-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
    </defs>

    <ellipse data-part="shadow" cx="212" cy="240" rx="90" ry="52" transform="rotate(-32 212 240)" fill="rgba(23,40,32,0.13)" filter="url(#bee-blur)"/>

    <g data-part="actor">
      <g transform="translate(210, 210) rotate(-32)">
        <!-- Hairy pollen-carrying legs -->
        <g stroke="#292524" stroke-width="4.4" stroke-linecap="round" fill="none">
          <path d="M22,-18 L34,-42 L48,-50"/>
          <path d="M22,18 L34,42 L48,50"/>
          <path d="M0,-22 L-6,-52 L-18,-62"/>
          <path d="M0,22 L-6,52 L-18,62"/>
          <path d="M-24,-20 L-46,-46 L-68,-52"/>
          <path d="M-24,20 L-46,46 L-68,52"/>
        </g>
        <!-- Tiny golden pollen baskets on hind legs -->
        <ellipse cx="-42" cy="-42" rx="6" ry="3.5" transform="rotate(42 -42 -42)" fill="#facc15" opacity="0.85"/>
        <ellipse cx="-42" cy="42" rx="6" ry="3.5" transform="rotate(-42 -42 42)" fill="#facc15" opacity="0.85"/>

        <!-- Veined Hind Wings -->
        <g data-part="wing-bl" transform="translate(-4, -14)">
          <path d="M0,0 C-18,-36 -28,-74 -16,-92 C-6,-104 12,-94 16,-70 C20,-42 12,-14 4,0 Z" fill="url(#bee-wing)" stroke="rgba(100,116,139,0.58)" stroke-width="1.15"/>
          <path d="M0,-8 C-6,-42 -8,-72 -4,-88 M-4,-42 L10,-46 M-6,-68 L10,-72" stroke="rgba(71,85,105,0.3)" stroke-width="0.8" fill="none"/>
        </g>
        <g data-part="wing-br" transform="translate(-4, 14)">
          <path d="M0,0 C-18,36 -28,74 -16,92 C-6,104 12,94 16,70 C20,42 12,14 4,0 Z" fill="url(#bee-wing)" stroke="rgba(100,116,139,0.58)" stroke-width="1.15"/>
          <path d="M0,8 C-6,42 -8,72 -4,88 M-4,42 L10,46 M-6,68 L10,72" stroke="rgba(71,85,105,0.3)" stroke-width="0.8" fill="none"/>
        </g>

        <!-- Veined Fore Wings -->
        <g data-part="wing-fl" transform="translate(10, -14)">
          <path d="M0,0 C-8,-48 -4,-98 14,-118 C28,-132 42,-118 40,-92 C36,-54 20,-18 6,0 Z" fill="url(#bee-wing)" stroke="rgba(71,85,105,0.65)" stroke-width="1.2"/>
          <path d="M4,-10 C8,-54 14,-90 22,-114 M2,-44 L24,-48 M4,-72 L30,-76 M8,-98 L30,-100" stroke="rgba(71,85,105,0.32)" stroke-width="0.85" fill="none"/>
        </g>
        <g data-part="wing-fr" transform="translate(10, 14)">
          <path d="M0,0 C-8,48 -4,98 14,118 C28,132 42,118 40,92 C36,54 20,18 6,0 Z" fill="url(#bee-wing)" stroke="rgba(71,85,105,0.65)" stroke-width="1.2"/>
          <path d="M4,10 C8,54 14,90 22,114 M2,44 L24,48 M4,72 L30,76 M8,98 L30,100" stroke="rgba(71,85,105,0.32)" stroke-width="0.85" fill="none"/>
        </g>

        <!-- Striped Abdomen with rounded velvety tip -->
        <g data-part="abdomen" transform="translate(-44, 0)">
          <ellipse cx="0" cy="0" rx="46" ry="29" fill="url(#bee-fur)" stroke="#451a03" stroke-width="1.4"/>
          <rect x="-32" y="-21" width="11" height="42" rx="5" fill="#292524" opacity="0.92"/>
          <rect x="-10" y="-28" width="12" height="56" rx="5" fill="#292524" opacity="0.94"/>
          <rect x="13" y="-26" width="11" height="52" rx="5" fill="#292524" opacity="0.92"/>
          <ellipse cx="-6" cy="-12" rx="26" ry="7" fill="rgba(255,255,255,0.22)"/>
        </g>

        <!-- Fuzzy Thorax -->
        <ellipse cx="14" cy="0" rx="28" ry="24" fill="url(#bee-thorax)" stroke="#3b230a" stroke-width="1.4"/>
        <ellipse cx="14" cy="0" rx="18" ry="15" fill="rgba(251,191,36,0.22)"/>

        <!-- Head -->
        <g data-part="head" transform="translate(46, 0)">
          <path data-part="ant-l" d="M12,-10 L26,-26 L44,-32" fill="none" stroke="#292524" stroke-width="2.4" stroke-linecap="round"/>
          <path data-part="ant-r" d="M12,10 L26,26 L44,32" fill="none" stroke="#292524" stroke-width="2.4" stroke-linecap="round"/>
          <ellipse cx="0" cy="0" rx="16" ry="18" fill="#292524"/>
          <ellipse cx="3" cy="-11" rx="6" ry="7.4" fill="#0f172a"/>
          <ellipse cx="3" cy="11" rx="6" ry="7.4" fill="#0f172a"/>
          <circle cx="4.8" cy="-13.2" r="1.8" fill="rgba(255,255,255,0.68)"/>
          <circle cx="4.8" cy="8.8" r="1.8" fill="rgba(255,255,255,0.68)"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function frogRig() {
  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Katak pohon hijau bernapas dan melompat tinggi">
    <defs>
      <radialGradient id="fr-skin" cx="44%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#a7f382"/>
        <stop offset="46%" stop-color="#4ea83b"/>
        <stop offset="100%" stop-color="#1e6325"/>
      </radialGradient>
      <radialGradient id="fr-web" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#a3be4a" stop-opacity="0.88"/>
      </radialGradient>
      <radialGradient id="fr-eye" cx="38%" cy="30%" r="62%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="56%" stop-color="#ca8a04"/>
        <stop offset="100%" stop-color="#713f12"/>
      </radialGradient>
      <filter id="fr-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="9"/>
      </filter>
    </defs>

    <ellipse data-part="shadow" cx="210" cy="248" rx="98" ry="66" fill="rgba(23,40,32,0.14)" filter="url(#fr-blur)"/>

    <g data-part="actor">
      <g transform="translate(210, 212)">
        <g data-part="hind-leg-l" transform="translate(-32, 34)">
          <path d="M4,-6 C-38,-14 -68,18 -46,52 C-26,76 12,68 10,48 C6,34 -8,28 -18,22 Z" fill="url(#fr-skin)" stroke="#1b4d1f" stroke-width="1.4"/>
          <path data-part="foot-l" d="M-24,52 L-64,70 C-54,84 -38,84 -28,74 L-12,88 C-2,84 4,70 -2,58 Z" fill="url(#fr-web)" stroke="#1b4d1f" stroke-width="1.15"/>
          <g fill="#a3e635" stroke="#1b4d1f" stroke-width="1">
            <circle cx="-66" cy="70" r="5.5"/>
            <circle cx="-42" cy="84" r="5.5"/>
            <circle cx="-12" cy="90" r="5.5"/>
          </g>
        </g>

        <g data-part="hind-leg-r" transform="translate(32, 34)">
          <path d="M-4,-6 C38,-14 68,18 46,52 C26,76 -12,68 -10,48 C-6,34 8,28 18,22 Z" fill="url(#fr-skin)" stroke="#1b4d1f" stroke-width="1.4"/>
          <path data-part="foot-r" d="M24,52 L64,70 C54,84 38,84 28,74 L12,88 C2,84 -4,70 2,58 Z" fill="url(#fr-web)" stroke="#1b4d1f" stroke-width="1.15"/>
          <g fill="#a3e635" stroke="#1b4d1f" stroke-width="1">
            <circle cx="66" cy="70" r="5.5"/>
            <circle cx="42" cy="84" r="5.5"/>
            <circle cx="12" cy="90" r="5.5"/>
          </g>
        </g>

        <g data-part="arm-l" transform="translate(-38, -22)">
          <path d="M0,0 C-22,-10 -38,-24 -42,-42" fill="none" stroke="#3c9430" stroke-width="15" stroke-linecap="round"/>
          <path d="M-42,-42 L-58,-54 L-40,-64 L-26,-54 Z" fill="url(#fr-web)" stroke="#1b4d1f" stroke-width="1"/>
          <circle cx="-58" cy="-54" r="5.5" fill="#a3e635" stroke="#1b4d1f" stroke-width="1"/>
          <circle cx="-40" cy="-64" r="5.5" fill="#a3e635" stroke="#1b4d1f" stroke-width="1"/>
          <circle cx="-26" cy="-56" r="5.5" fill="#a3e635" stroke="#1b4d1f" stroke-width="1"/>
        </g>

        <g data-part="arm-r" transform="translate(38, -22)">
          <path d="M0,0 C22,-10 38,-24 42,-42" fill="none" stroke="#3c9430" stroke-width="15" stroke-linecap="round"/>
          <path d="M42,-42 L58,-54 L40,-64 L26,-54 Z" fill="url(#fr-web)" stroke="#1b4d1f" stroke-width="1"/>
          <circle cx="58" cy="-54" r="5.5" fill="#a3e635" stroke="#1b4d1f" stroke-width="1"/>
          <circle cx="40" cy="-64" r="5.5" fill="#a3e635" stroke="#1b4d1f" stroke-width="1"/>
          <circle cx="26" cy="-56" r="5.5" fill="#a3e635" stroke="#1b4d1f" stroke-width="1"/>
        </g>

        <g data-part="abdomen">
          <ellipse cx="0" cy="4" rx="46" ry="54" fill="url(#fr-skin)" stroke="#1b4d1f" stroke-width="1.5"/>
          <path d="M0,-44 L0,52" stroke="rgba(220,252,231,0.34)" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="-12" cy="-8" rx="18" ry="28" fill="rgba(220,252,231,0.28)"/>
        </g>

        <ellipse data-part="vocal-sac" cx="0" cy="-54" rx="28" ry="18" fill="#fef08a" opacity="0.28"/>

        <g data-part="head" transform="translate(0, -48)">
          <path d="M-40,2 C-38,-28 -18,-44 0,-46 C18,-44 38,-28 40,2 C26,18 -26,18 -40,2 Z" fill="url(#fr-skin)" stroke="#1b4d1f" stroke-width="1.5"/>
          <g data-part="eye-l" transform="translate(-24, -18)">
            <circle cx="0" cy="0" r="14" fill="#3c9430" stroke="#1b4d1f" stroke-width="1.3"/>
            <circle cx="0" cy="-2" r="10.2" fill="url(#fr-eye)"/>
            <ellipse cx="0" cy="-2" rx="6.2" ry="3.2" fill="#172820"/>
            <circle cx="-3" cy="-5" r="2.4" fill="#ffffff"/>
          </g>
          <g data-part="eye-r" transform="translate(24, -18)">
            <circle cx="0" cy="0" r="14" fill="#3c9430" stroke="#1b4d1f" stroke-width="1.3"/>
            <circle cx="0" cy="-2" r="10.2" fill="url(#fr-eye)"/>
            <ellipse cx="0" cy="-2" rx="6.2" ry="3.2" fill="#172820"/>
            <circle cx="-3" cy="-5" r="2.4" fill="#ffffff"/>
          </g>
          <circle cx="-8" cy="-32" r="2.1" fill="#14532d"/>
          <circle cx="8" cy="-32" r="2.1" fill="#14532d"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function fireflyRig() {
  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Kunang-kunang menyalakan cahaya hangat di malam hari">
    <defs>
      <radialGradient id="ff-aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fef9c3" stop-opacity="1"/>
        <stop offset="32%" stop-color="#fde047" stop-opacity="0.78"/>
        <stop offset="68%" stop-color="#facc15" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#facc15" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ff-shell" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#64748b"/>
        <stop offset="45%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <radialGradient id="ff-pronotum" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fdba74"/>
        <stop offset="55%" stop-color="#ea580c"/>
        <stop offset="100%" stop-color="#7c2d12"/>
      </radialGradient>
      <filter id="ff-glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="16"/>
      </filter>
    </defs>

    <ellipse data-part="shadow" cx="212" cy="242" rx="74" ry="44" transform="rotate(-24 212 242)" fill="rgba(23,40,32,0.14)"/>

    <g data-part="actor">
      <circle data-part="lantern-aura" cx="164" cy="246" r="112" fill="url(#ff-aura)" opacity="0.28" filter="url(#ff-glow)"/>

      <g transform="translate(210, 208) rotate(-36)">
        <g data-part="wing-bl" transform="translate(10, -8)">
          <path d="M0,0 C-22,-44 -68,-82 -108,-76 C-118,-60 -86,-22 -30,2 Z" fill="rgba(241,245,249,0.74)" stroke="#64748b" stroke-width="1.15"/>
          <path d="M-12,-14 C-42,-42 -74,-58 -98,-64" stroke="rgba(100,116,139,0.38)" stroke-width="0.9" fill="none"/>
        </g>
        <g data-part="wing-br" transform="translate(10, 8)">
          <path d="M0,0 C-22,44 -68,82 -108,76 C-118,60 -86,22 -30,-2 Z" fill="rgba(241,245,249,0.74)" stroke="#64748b" stroke-width="1.15"/>
          <path d="M-12,14 C-42,42 -74,58 -98,64" stroke="rgba(100,116,139,0.38)" stroke-width="0.9" fill="none"/>
        </g>

        <g data-part="elytra-l" transform="translate(14, -6)">
          <path d="M0,0 C-28,-22 -84,-24 -108,-6 C-86,4 -36,6 0,2 Z" fill="url(#ff-shell)" stroke="#0f172a" stroke-width="1.35"/>
          <path d="M-16,-6 C-48,-15 -78,-14 -96,-7" stroke="rgba(226,232,240,0.28)" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        </g>
        <g data-part="elytra-r" transform="translate(14, 6)">
          <path d="M0,0 C-28,22 -84,24 -108,6 C-86,-4 -36,-6 0,-2 Z" fill="url(#ff-shell)" stroke="#0f172a" stroke-width="1.35"/>
        </g>

        <ellipse cx="-18" cy="0" rx="44" ry="18" fill="#475569" stroke="#1e293b" stroke-width="1.2"/>
        <ellipse data-part="lantern" cx="-54" cy="0" rx="28" ry="16" fill="#fde047" stroke="#eab308" stroke-width="1.2" opacity="0.9"/>
        <ellipse data-part="lantern-core" cx="-54" cy="0" rx="15" ry="9" fill="#fefce8" opacity="0.96"/>

        <ellipse cx="26" cy="0" rx="22" ry="20" fill="url(#ff-pronotum)" stroke="#7c2d12" stroke-width="1.35"/>
        <ellipse cx="26" cy="0" rx="8" ry="9" fill="#431407" opacity="0.72"/>

        <g data-part="head" transform="translate(50, 0)">
          <path data-part="ant-l" d="M10,-8 C28,-20 48,-24 68,-26" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
          <path data-part="ant-r" d="M10,8 C28,20 48,24 68,26" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="13" fill="#1e293b"/>
          <circle cx="6" cy="-7" r="4.2" fill="#0f172a"/>
          <circle cx="6" cy="7" r="4.2" fill="#0f172a"/>
          <circle cx="7" cy="-8.2" r="1.2" fill="rgba(255,255,255,0.65)"/>
          <circle cx="7" cy="5.8" r="1.2" fill="rgba(255,255,255,0.65)"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function wormRig() {
  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Cacing tanah menggeliat dan merayap lentur">
    <defs>
      <radialGradient id="wm-seg" cx="38%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#fbcfe8"/>
        <stop offset="46%" stop-color="#d4767b"/>
        <stop offset="100%" stop-color="#8c4146"/>
      </radialGradient>
      <filter id="wm-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
    </defs>

    <ellipse data-part="shadow" cx="210" cy="242" rx="138" ry="44" fill="rgba(107, 94, 76, 0.22)" filter="url(#wm-blur)"/>

    <g data-part="actor">
      <g transform="translate(210, 210)">
        <g data-part="seg-1"><ellipse cx="-112" cy="18" rx="17" ry="14" fill="url(#wm-seg)" stroke="#753338" stroke-width="1.1"/></g>
        <g data-part="seg-2"><ellipse cx="-88" cy="2" rx="19" ry="16" fill="url(#wm-seg)" stroke="#753338" stroke-width="1.1"/></g>
        <g data-part="seg-3"><ellipse cx="-62" cy="-14" rx="21" ry="17.5" fill="url(#wm-seg)" stroke="#753338" stroke-width="1.1"/></g>
        <g data-part="seg-4"><ellipse cx="-34" cy="-18" rx="22" ry="18.5" fill="url(#wm-seg)" stroke="#753338" stroke-width="1.1"/></g>
        <g data-part="seg-5"><ellipse cx="-6" cy="-6" rx="22.5" ry="19" fill="url(#wm-seg)" stroke="#753338" stroke-width="1.1"/></g>
        <g data-part="seg-6">
          <ellipse cx="22" cy="10" rx="27" ry="22" fill="#e8a1a5" stroke="#853d42" stroke-width="1.4"/>
          <ellipse cx="18" cy="1" rx="13" ry="4.5" fill="rgba(255,255,255,0.38)"/>
        </g>
        <g data-part="seg-7"><ellipse cx="52" cy="14" rx="22" ry="18.5" fill="url(#wm-seg)" stroke="#753338" stroke-width="1.1"/></g>
        <g data-part="seg-8"><ellipse cx="80" cy="4" rx="20" ry="17" fill="url(#wm-seg)" stroke="#753338" stroke-width="1.1"/></g>
        <g data-part="seg-9"><ellipse cx="106" cy="-10" rx="18" ry="15" fill="url(#wm-seg)" stroke="#753338" stroke-width="1.1"/></g>
        <g data-part="seg-10">
          <ellipse cx="128" cy="-18" rx="15" ry="12.5" fill="url(#wm-seg)" stroke="#753338" stroke-width="1.1"/>
          <ellipse cx="126" cy="-22" rx="6" ry="3.2" fill="rgba(255,255,255,0.5)"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function millipedeRig() {
  const segs = [];
  const count = 11;
  for (let i = 0; i < count; i += 1) {
    const x = -110 + i * 22;
    const y = Math.sin(i * 0.65) * 16;
    const shade = i % 2 === 0 ? 'url(#mp-dark)' : 'url(#mp-warm)';
    segs.push(`
      <g data-part="mseg-${i}" transform="translate(${x}, ${y})">
        <g data-part="mleg-${i}" stroke="#4a1d12" stroke-width="2.1" stroke-linecap="round">
          <line x1="-4" y1="13" x2="-9" y2="35"/>
          <line x1="4" y1="13" x2="9" y2="35"/>
          <line x1="-4" y1="-13" x2="-9" y2="-33"/>
          <line x1="4" y1="-13" x2="9" y2="-33"/>
        </g>
        <ellipse cx="0" cy="0" rx="18.5" ry="16" fill="${shade}" stroke="#3e160c" stroke-width="1.25"/>
        <ellipse cx="-3" cy="-6" rx="8" ry="3.6" fill="rgba(255,232,210,0.4)"/>
        ${
          i === count - 1
            ? `<circle cx="9" cy="-5.5" r="2.7" fill="#172820"/><circle cx="9" cy="5.5" r="2.7" fill="#172820"/>
               <circle cx="9.8" cy="-6.3" r="0.9" fill="#ffffff"/>
               <path d="M15,-6 Q26,-16 38,-14" fill="none" stroke="#4a1d12" stroke-width="2.1" stroke-linecap="round"/>
               <path d="M15,6 Q26,16 38,14" fill="none" stroke="#4a1d12" stroke-width="2.1" stroke-linecap="round"/>`
            : ''
        }
      </g>
    `);
  }

  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Kaki seribu menggulung tubuh menjadi spiral pertahanan">
    <defs>
      <radialGradient id="mp-dark" cx="38%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#c9653c"/>
        <stop offset="55%" stop-color="#8c3219"/>
        <stop offset="100%" stop-color="#47180c"/>
      </radialGradient>
      <radialGradient id="mp-warm" cx="38%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#e38252"/>
        <stop offset="55%" stop-color="#b44924"/>
        <stop offset="100%" stop-color="#5d2010"/>
      </radialGradient>
      <filter id="mp-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
    </defs>
    <ellipse data-part="shadow" cx="210" cy="242" rx="130" ry="44" fill="rgba(23,40,32,0.16)" filter="url(#mp-blur)"/>
    <g data-part="actor">
      <g transform="translate(210, 210)">
        ${segs.join('')}
      </g>
    </g>
  </svg>`;
}

function ladybugRig() {
  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Kepik merah membuka sayap dan terbang pelan">
    <defs>
      <radialGradient id="lb-shell" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#fca5a5"/>
        <stop offset="32%" stop-color="#ef4444"/>
        <stop offset="76%" stop-color="#b91c1c"/>
        <stop offset="100%" stop-color="#7f1d1d"/>
      </radialGradient>
      <filter id="lb-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
    </defs>

    <ellipse data-part="shadow" cx="212" cy="238" rx="86" ry="62" fill="rgba(23,40,32,0.16)" filter="url(#lb-blur)"/>

    <g data-part="actor">
      <g transform="translate(210, 212) rotate(-24)">
        <g stroke="#1f2937" stroke-width="4.4" stroke-linecap="round" fill="none">
          <path d="M22,-30 L42,-58 L58,-68"/>
          <path d="M22,30 L42,58 L58,68"/>
          <path d="M-4,-34 L-12,-66 L-26,-78"/>
          <path d="M-4,34 L-12,66 L-26,78"/>
          <path d="M-32,-28 L-58,-52 L-76,-60"/>
          <path d="M-32,28 L-58,52 L-76,60"/>
        </g>

        <ellipse cx="-14" cy="0" rx="54" ry="42" fill="#1f2937"/>

        <g data-part="wing-fl" transform="translate(12, -10)" opacity="0">
          <path d="M0,0 C-18,-56 -72,-104 -128,-96 C-138,-72 -96,-28 -26,2 Z" fill="rgba(241,245,249,0.84)" stroke="#475569" stroke-width="1.2"/>
          <path d="M-16,-18 C-56,-52 -96,-72 -118,-78" stroke="rgba(71,85,105,0.38)" stroke-width="1" fill="none"/>
        </g>
        <g data-part="wing-fr" transform="translate(12, 10)" opacity="0">
          <path d="M0,0 C-18,56 -72,104 -128,96 C-138,72 -96,28 -26,-2 Z" fill="rgba(241,245,249,0.84)" stroke="#475569" stroke-width="1.2"/>
          <path d="M-16,18 C-56,52 -96,72 -118,78" stroke="rgba(71,85,105,0.38)" stroke-width="1" fill="none"/>
        </g>

        <g data-part="elytra-l" transform="translate(26, -2)">
          <path d="M0,0 C-4,-48 -42,-70 -96,-48 C-112,-36 -112,-14 -100,0 Z" fill="url(#lb-shell)" stroke="#7f1d1d" stroke-width="1.4"/>
          <circle cx="-30" cy="-24" r="10.5" fill="#1f2937"/>
          <circle cx="-68" cy="-32" r="11" fill="#1f2937"/>
          <circle cx="-54" cy="-12" r="8" fill="#1f2937"/>
          <ellipse cx="-38" cy="-38" rx="18" ry="5.5" transform="rotate(-14 -38 -38)" fill="rgba(255,255,255,0.38)"/>
        </g>

        <g data-part="elytra-r" transform="translate(26, 2)">
          <path d="M0,0 C-4,48 -42,70 -96,48 C-112,36 -112,14 -100,0 Z" fill="url(#lb-shell)" stroke="#7f1d1d" stroke-width="1.4"/>
          <circle cx="-30" cy="24" r="10.5" fill="#1f2937"/>
          <circle cx="-68" cy="32" r="11" fill="#1f2937"/>
          <circle cx="-54" cy="12" r="8" fill="#1f2937"/>
        </g>

        <g data-part="head" transform="translate(46, 0)">
          <path d="M0,-32 C22,-30 34,-18 34,0 C34,18 22,30 0,32 C-12,18 -12,-18 0,-32 Z" fill="#1f2937"/>
          <ellipse cx="14" cy="-14" rx="7" ry="6" fill="#f8fafc"/>
          <ellipse cx="14" cy="14" rx="7" ry="6" fill="#f8fafc"/>
          <path d="M26,-10 L42,-22 M26,10 L42,22" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function butterflyRig() {
  return `
  <svg class="rig-svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Kupu-kupu kuning mengepak sayap lembut">
    <defs>
      <radialGradient id="bf-wing" cx="42%" cy="34%" r="72%">
        <stop offset="0%" stop-color="#fef9c3"/>
        <stop offset="48%" stop-color="#facc15"/>
        <stop offset="86%" stop-color="#eab308"/>
        <stop offset="100%" stop-color="#ca8a04"/>
      </radialGradient>
      <filter id="bf-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
    </defs>

    <ellipse data-part="shadow" cx="212" cy="248" rx="94" ry="48" fill="rgba(23,40,32,0.12)" filter="url(#bf-blur)"/>

    <g data-part="actor">
      <g transform="translate(210, 210)">
        <g data-part="wing-l" transform="translate(-4, 0)">
          <path d="M0,-8 C-26,-78 -118,-112 -144,-62 C-160,-28 -114,4 -4,2 Z" fill="url(#bf-wing)" stroke="#292524" stroke-width="5.2" stroke-linejoin="round"/>
          <path d="M0,4 C-38,14 -116,28 -108,84 C-98,128 -36,112 -2,22 Z" fill="url(#bf-wing)" stroke="#292524" stroke-width="4.4" stroke-linejoin="round"/>
          <g stroke="rgba(161, 98, 7, 0.34)" stroke-width="1.2" fill="none">
            <path d="M-4,-8 L-120,-54 M-4,-4 L-112,-24 M-4,8 L-92,46 M-4,12 L-72,88"/>
          </g>
          <circle cx="-78" cy="-42" r="10" fill="rgba(255,255,255,0.48)"/>
          <circle cx="-64" cy="58" r="8" fill="rgba(255,255,255,0.42)"/>
        </g>

        <g data-part="wing-r" transform="translate(4, 0)">
          <path d="M0,-8 C26,-78 118,-112 144,-62 C160,-28 114,4 4,2 Z" fill="url(#bf-wing)" stroke="#292524" stroke-width="5.2" stroke-linejoin="round"/>
          <path d="M0,4 C38,14 116,28 108,84 C98,128 36,112 2,22 Z" fill="url(#bf-wing)" stroke="#292524" stroke-width="4.4" stroke-linejoin="round"/>
          <g stroke="rgba(161, 98, 7, 0.34)" stroke-width="1.2" fill="none">
            <path d="M4,-8 L120,-54 M4,-4 L112,-24 M4,8 L92,46 M4,12 L72,88"/>
          </g>
          <circle cx="78" cy="-42" r="10" fill="rgba(255,255,255,0.48)"/>
          <circle cx="64" cy="58" r="8" fill="rgba(255,255,255,0.42)"/>
        </g>

        <ellipse cx="0" cy="8" rx="9" ry="56" fill="#292524"/>
        <ellipse cx="0" cy="-10" rx="10" ry="18" fill="#44403c"/>
        <circle cx="0" cy="-46" r="10" fill="#292524"/>
        <path data-part="ant-l" d="M-4,-54 Q-22,-84 -32,-92" fill="none" stroke="#292524" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="-33" cy="-93" r="3.2" fill="#292524"/>
        <path data-part="ant-r" d="M4,-54 Q22,-84 32,-92" fill="none" stroke="#292524" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="33" cy="-93" r="3.2" fill="#292524"/>
      </g>
    </g>
  </svg>`;
}
