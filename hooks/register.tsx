import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Grave Engine: a moonlit graveyard by night, a foggy dusk by day, lit by embers.
const { theme, problems } = makeColors({
  label: 'Grave Engine',
  roles: { accent: '#d9822b', danger: '#b3392f', success: '#5f8a4a', warning: '#c9a227', pro: '#8a6fc0' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e3e1db',
        'surface-1': '#eae8e2',
        'surface-2': '#f2f0ea',
        'text-primary': '#1c1e22',
        'text-secondary': '#43464d',
        'text-muted': '#5a5d64',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#111317',
        'surface-1': '#16191e',
        'surface-2': '#1c1f25',
        'surface-3': '#21242b',
        'text-primary': '#ebe6da',
        'text-secondary': '#c6c0b2',
        'text-muted': '#a09a8c',
      },
    },
  },
})

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
  .sky { fill: #0d1016; }
  .moon { fill: #e9e3cf; }
  .halo { fill: url(#moonGlow); opacity: 0.8; }
  .star { fill: #eee9da; opacity: 0.85; transform-box: fill-box; transform-origin: center; animation: twinkle 5s ease-in-out infinite; }
  .s2 { animation-duration: 6.5s; animation-delay: 1.5s; }
  .s3 { animation-duration: 8s; animation-delay: 3s; }
  .s4 { animation-duration: 7s; animation-delay: 4.5s; }
  .sparkle { fill: #fffbe8; transform-box: fill-box; transform-origin: center; animation: sparkle 6s ease-in-out infinite; }
  .sp2 { animation-delay: 2.5s; animation-duration: 7.5s; }
  .shoot { stroke: #fffbe8; stroke-width: 2.5; stroke-linecap: round; opacity: 0; animation: shoot 16s ease-in infinite; }
  .shoot2 { animation-delay: 9s; animation-duration: 23s; }
  .halo { animation: glow 12s ease-in-out infinite; }
  .bat { fill: #050608; animation: fly 38s linear infinite; }
  .bat2 { animation-duration: 52s; animation-delay: 17s; }
  .wing { transform-box: fill-box; transform-origin: center; animation: flap 0.9s ease-in-out infinite; }
  @keyframes sparkle { 0%, 100% { opacity: 0.25; transform: scale(0.6) rotate(0deg); } 50% { opacity: 1; transform: scale(1.15) rotate(45deg); } }
  @keyframes shoot { 0%, 88% { opacity: 0; transform: translate(0, 0); } 90% { opacity: 0.9; } 97% { opacity: 0; transform: translate(-420px, 210px); } 100% { opacity: 0; transform: translate(-420px, 210px); } }
  @keyframes glow { 0%, 100% { opacity: 0.7; } 50% { opacity: 1; } }
  /* bats swoop as they fly; one roosts under the dead tree and now and then takes a lap of the sky */
  .bat-swoop { animation: swoop 7s ease-in-out infinite; }
  .bat2 .bat-swoop { animation-duration: 9s; animation-delay: 2s; }
  .roost-bat { animation: roost 70s ease-in-out infinite; }
  .roost-hang { animation: hang 70s linear infinite; }
  .roost-sway { transform-box: fill-box; transform-origin: top; animation: sway 6s ease-in-out infinite; }
  .roost-fly { opacity: 0; animation: roostfly 70s linear infinite; }
  @keyframes swoop { 0%, 100% { transform: translateY(0) rotate(0deg); } 25% { transform: translateY(-34px) rotate(-8deg); } 50% { transform: translateY(6px) rotate(4deg); } 75% { transform: translateY(-20px) rotate(-5deg); } }
  @keyframes roost { 0%, 70% { transform: translate(403px, 632px); } 75% { transform: translate(300px, 450px); } 81% { transform: translate(90px, 300px); } 87% { transform: translate(560px, 230px); } 93% { transform: translate(430px, 540px); } 96.5%, 100% { transform: translate(403px, 632px); } }
  @keyframes hang { 0%, 69.5%, 97%, 100% { opacity: 1; } 70%, 96.5% { opacity: 0; } }
  @keyframes roostfly { 0%, 69.5%, 97%, 100% { opacity: 0; } 70%, 96.5% { opacity: 1; } }
  @keyframes sway { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
  @keyframes fly { 0% { transform: translate(-120px, 420px); } 50% { transform: translate(800px, 300px); } 100% { transform: translate(1750px, 380px); } }
  @keyframes flap { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.35); } }
  .hill-far { fill: #0f1219; }
  .hill-near { fill: #0b0d11; }
  .stone { fill: #08090c; }
  .ember { fill: #d9822b; opacity: 0.55; animation: flicker 7s ease-in-out infinite; }
  .fog { fill: url(#fogFade); opacity: 0.16; animation: drift 80s linear infinite alternate; }
  .fog-stop { stop-color: #8a93a6; }
  .fog2 { animation-duration: 120s; animation-direction: alternate-reverse; opacity: 0.13; }
  @keyframes twinkle { 0%, 100% { opacity: 0.85; transform: scale(1); } 50% { opacity: 0.2; transform: scale(0.6); } }
  @keyframes flicker { 0%, 100% { opacity: 0.55; } 50% { opacity: 0.35; } }
  @keyframes drift { from { transform: translateX(-120px); } to { transform: translateX(120px); } }
  .sky { fill: url(#skyNight); }
  .sky-day { display: none; }
  .crater { fill: #cfc8b1; opacity: 0.55; }
  .cloud { fill: #2a2f3b; opacity: 0.55; animation: cloud 140s linear infinite; }
  .tree { fill: none; stroke: #07080b; stroke-linecap: round; }
  .fence { fill: none; stroke: #07080b; stroke-width: 3; }
  .rim { fill: none; stroke: #e9e3cf; stroke-width: 1.5; opacity: 0.18; }
  .candle-glow { fill: url(#emberGlow); animation: flicker 7s ease-in-out infinite; }
  .wisp { fill: url(#wispGlow); animation: wisp 26s ease-in-out infinite; }
  .wisp2 { animation-duration: 34s; animation-delay: 8s; }
  .wisp-core { fill: #bfe8d8; opacity: 0.7; }
  .ghost { animation: haunt 200s ease-in-out infinite; }
  .ghost-body { animation: bob 5s ease-in-out infinite; }
  .ghost-face { transform-box: fill-box; transform-origin: center; animation: blink 6.3s ease-in-out infinite; }
  .boo { opacity: 0; animation: boo 200s linear infinite; }
  .boo-bubble { fill: #e8f0f2; opacity: 0.85; }
  .boo-text { fill: none; stroke: #0b0e14; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .snuff { animation: snuff 200s linear infinite; }
  .critter { fill: #07080b; }
  .critter-line { fill: none; stroke: #07080b; stroke-width: 2; stroke-linecap: round; }
  .crow { animation: crowhop 26s ease-in-out infinite; }
  .crow-head { transform-box: fill-box; transform-origin: bottom; animation: crowhead 23s ease-in-out infinite; }
  .crow-turn { transform-box: fill-box; transform-origin: center; animation: crowturn 37s ease-in-out infinite; }
  .crow-jaw { transform-box: fill-box; transform-origin: left top; animation: crowjaw 31s ease-in-out infinite; }
  .caw { fill: none; stroke: #c9c2a8; stroke-width: 2; stroke-linecap: round; opacity: 0; animation: caw 31s linear infinite; }
  /* crow antics: looks around and pecks, turns round on its perch, caws now and then */
  @keyframes crowhead { 0%, 14%, 100% { transform: rotate(0deg); } 18%, 28% { transform: rotate(-22deg); } 32%, 40% { transform: rotate(14deg); } 44%, 58% { transform: rotate(0deg); } 61%, 65%, 69% { transform: rotate(48deg); } 63%, 67%, 71% { transform: rotate(4deg); } 74% { transform: rotate(0deg); } 82%, 88% { transform: rotate(-10deg); } 92% { transform: rotate(0deg); } }
  @keyframes crowturn { 0%, 44%, 84%, 100% { transform: scaleX(1); } 47%, 81% { transform: scaleX(-1); } }
  @keyframes crowjaw { 0%, 70%, 74%, 78%, 100% { transform: rotate(0deg); } 72%, 76% { transform: rotate(30deg); } }
  @keyframes caw { 0%, 71.5%, 74.5%, 75.5%, 78.5%, 100% { opacity: 0; } 72%, 74%, 76%, 78% { opacity: 0.9; } }
  .crow-wing { transform-box: fill-box; transform-origin: left; animation: crowflap 26s ease-in-out infinite; }
  .crow-eye { fill: #c9c2a8; }
  .owl-eye { fill: #d9b24a; transform-box: fill-box; transform-origin: center; animation: owlblink 8s ease-in-out infinite; }
  .owl-eyes { animation: owllook 17s ease-in-out infinite; }
  /* owl antics: tilts its head, puffs up and hoots, turns its head right round, winks, dozes off */
  .owl-tilt { transform-box: fill-box; transform-origin: bottom; animation: owltilt 19s ease-in-out infinite; }
  .owl-puff { transform-box: fill-box; transform-origin: bottom; animation: owlpuff 33s ease-in-out infinite; }
  .owl-back { animation: owlback 41s ease-in-out infinite; }
  .owl-sleepy { transform-box: fill-box; transform-origin: center; animation: owlsleepy 47s ease-in-out infinite; }
  .owl-wink { transform-box: fill-box; transform-origin: center; animation: owlwink 29s ease-in-out infinite; }
  .hoot { fill: none; stroke: #c9c2a8; stroke-width: 2; stroke-linecap: round; opacity: 0; animation: hoot 33s linear infinite; }
  @keyframes owltilt { 0%, 30%, 50%, 55%, 72%, 100% { transform: rotate(0deg); } 35%, 45% { transform: rotate(-12deg); } 60%, 68% { transform: rotate(10deg); } }
  @keyframes owlpuff { 0%, 58%, 72%, 78%, 82%, 86%, 100% { transform: scale(1, 1); } 61%, 69% { transform: scale(1.14, 1.06); } 80%, 84% { transform: scale(1.05, 0.94); } }
  @keyframes hoot { 0%, 79%, 81.5%, 83%, 85.5%, 100% { opacity: 0; } 80%, 84% { opacity: 0.9; } }
  @keyframes owlback { 0%, 54%, 66%, 100% { opacity: 1; } 57%, 63% { opacity: 0; } }
  @keyframes owlsleepy { 0%, 20%, 42%, 100% { transform: scaleY(1); } 24%, 38% { transform: scaleY(0.3); } }
  @keyframes owlwink { 0%, 48%, 54%, 100% { transform: scaleY(1); } 50%, 52% { transform: scaleY(0.1); } }
  /* hands: one waves and later beckons; a second one creeps up on the left and grabs at the air */
  .hand { animation: handrise 90s ease-in-out infinite; }
  .hand-wave { transform-box: fill-box; transform-origin: bottom; animation: handwave 90s ease-in-out infinite; }
  .hand2 { animation: hand2rise 77s ease-in-out infinite; }
  .hand2-grab { transform-box: fill-box; transform-origin: bottom; animation: hand2grab 77s ease-in-out infinite; }
  .bone { fill: none; stroke: #b9b3a3; stroke-width: 4; stroke-linecap: round; }
  @keyframes crowhop { 0%, 30% { transform: translate(0, 0); } 32% { transform: translate(0, -14px); } 34%, 70% { transform: translate(0, 0); } 72% { transform: translate(0, -12px); } 74%, 100% { transform: translate(0, 0); } }
  /* routes: the crow and owl move to a new perch every few minutes */
  .crow-route { animation: crowroute 600s ease-in-out infinite; }
  .crow-air { opacity: 0; animation: crowair 600s linear infinite; }
  .crow-rest { animation: crowrest 600s linear infinite; }
  .flap { transform-box: fill-box; transform-origin: bottom; animation: fastflap 0.4s ease-in-out infinite; }
  .owl-route { animation: owlroute 840s ease-in-out infinite; }
  .owl-air { opacity: 0; animation: owlair 840s linear infinite; }
  @keyframes crowroute {
    0%, 24% { transform: translate(300px, 723px) scale(-1, 1); }
    24.6% { transform: translate(220px, 640px) scale(-1, 1); }
    25.2%, 49% { transform: translate(120px, 698px) scale(-1, 1); }
    49.01% { transform: translate(120px, 698px) scale(1, 1); }
    50% { transform: translate(720px, 560px) scale(1, 1); }
    51%, 74% { transform: translate(1325px, 688px) scale(1, 1); }
    74.6% { transform: translate(1400px, 640px) scale(1, 1); }
    75.2%, 98% { transform: translate(1480px, 730px) scale(1, 1); }
    98.01% { transform: translate(1480px, 730px) scale(-1, 1); }
    99% { transform: translate(900px, 560px) scale(-1, 1); }
    100% { transform: translate(300px, 723px) scale(-1, 1); }
  }
  @keyframes crowair {
    0%, 24%, 25.2%, 49%, 51%, 74%, 75.2%, 98%, 100% { opacity: 0; }
    24.1%, 25.1%, 49.1%, 50.9%, 74.1%, 75.1%, 98.1%, 99.9% { opacity: 1; }
  }
  @keyframes crowrest {
    0%, 24%, 25.2%, 49%, 51%, 74%, 75.2%, 98%, 100% { opacity: 1; }
    24.1%, 25.1%, 49.1%, 50.9%, 74.1%, 75.1%, 98.1%, 99.9% { opacity: 0; }
  }
  @keyframes fastflap { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(-0.6); } }
  @keyframes owlroute {
    0%, 32% { transform: translate(452px, 572px); }
    33% { transform: translate(1000px, 430px); }
    34%, 65% { transform: translate(1525px, 496px); }
    65.5% { transform: translate(1480px, 560px); }
    66%, 98% { transform: translate(1427px, 654px); }
    99% { transform: translate(950px, 450px); }
    100% { transform: translate(452px, 572px); }
  }
  @keyframes owlair {
    0%, 32%, 34%, 65%, 66%, 98%, 100% { opacity: 0; }
    32.1%, 33.9%, 65.1%, 65.9%, 98.1%, 99.9% { opacity: 1; }
  }
  @keyframes crowflap { 0%, 30%, 34%, 49%, 58%, 70%, 74%, 100% { transform: scaleX(1) rotate(0deg); } 31%, 33%, 71%, 73% { transform: scaleX(1.2) rotate(-35deg); } 32%, 72% { transform: scaleX(1.2) rotate(10deg); } 51%, 56% { transform: scaleX(1.35) rotate(-58deg); } 53.5% { transform: scaleX(1.35) rotate(-50deg); } }
  @keyframes owlblink { 0%, 90%, 100% { transform: scaleY(1); } 93% { transform: scaleY(0.1); } }
  @keyframes owllook { 0%, 30%, 100% { transform: translateX(0); } 35%, 55% { transform: translateX(-3px); } 60%, 80% { transform: translateX(3px); } }
  @keyframes handrise { 0%, 8%, 24%, 54%, 74%, 100% { transform: translateY(70px); } 11%, 21%, 57%, 71% { transform: translateY(0); } }
  @keyframes handwave { 0%, 12%, 19.5%, 59%, 70%, 100% { transform: rotate(0deg) scaleY(1); } 13%, 15%, 17% { transform: rotate(-14deg) scaleY(1); } 14%, 16%, 18% { transform: rotate(14deg) scaleY(1); } 60.5%, 63.5%, 66.5% { transform: rotate(26deg) scaleY(0.82); } 62%, 65%, 68% { transform: rotate(0deg) scaleY(1); } }
  @keyframes hand2rise { 0%, 30%, 45%, 100% { transform: translateY(70px); } 35%, 42% { transform: translateY(0); } }
  @keyframes hand2grab { 0%, 35.5%, 37%, 38.5%, 40%, 41.5%, 100% { transform: scale(1, 1) rotate(0deg); } 36.2%, 39.2% { transform: scale(0.82, 0.74) rotate(-10deg); } 37.7%, 40.7% { transform: scale(1.06, 1.04) rotate(6deg); } }
  @keyframes blink { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(0.1); } }
  @keyframes boo { 0%, 30.3% { opacity: 0; } 30.9%, 33.6% { opacity: 1; } 34.2%, 100% { opacity: 0; } }
  @keyframes snuff { 0%, 45.6% { opacity: 1; } 46.2%, 50.4% { opacity: 0; } 51.6%, 100% { opacity: 1; } }
  .ghost-sheet { fill: #e8f0f2; opacity: 0.42; }
  .ghost-glow { fill: url(#ghostGlow); }
  .ghost-eye { fill: #0b0e14; opacity: 0.8; }
  .ghost-hem { animation: hem 2.6s ease-in-out infinite; transform-box: fill-box; transform-origin: top; }
  /* one long routine: on the left drift, hide, peek, boo, loop, blow out a candle and get spooked; then underground to the right to wander, hop between two graves and loop */
  @keyframes haunt {
    0% { transform: translate(340px, 683px) scale(1, 1) rotate(0deg); opacity: 0; }
    1.8% { transform: translate(340px, 683px) scale(1, 1) rotate(0deg); opacity: 1; }
    8.4% { transform: translate(470px, 663px) scale(1, 1) rotate(0deg); }
    9.6% { transform: translate(470px, 663px) scale(-1, 1) rotate(0deg); }
    14.4% { transform: translate(230px, 663px) scale(-1, 1) rotate(0deg); }
    16.2% { transform: translate(230px, 663px) scale(-1, 1) rotate(0deg); }
    18.6% { transform: translate(230px, 840px) scale(-1, 1) rotate(0deg); }
    21.6% { transform: translate(120px, 840px) scale(1, 1) rotate(0deg); }
    23.4% { transform: translate(120px, 708px) scale(1, 1) rotate(0deg); }
    24.6% { transform: translate(120px, 708px) scale(-1, 1) rotate(0deg); }
    25.8% { transform: translate(120px, 708px) scale(1, 1) rotate(0deg); }
    27% { transform: translate(120px, 840px) scale(1, 1) rotate(0deg); }
    28.8% { transform: translate(300px, 840px) scale(1, 1) rotate(0deg); }
    30% { transform: translate(300px, 650px) scale(1.35, 1.35) rotate(0deg); }
    34.2% { transform: translate(300px, 650px) scale(1.35, 1.35) rotate(0deg); }
    36% { transform: translate(300px, 650px) scale(1, 1) rotate(0deg); }
    37.8% { transform: translate(340px, 590px) scale(1, 1) rotate(180deg); }
    39.6% { transform: translate(300px, 650px) scale(1, 1) rotate(360deg); }
    43.2% { transform: translate(195px, 745px) scale(-1, 1) rotate(360deg); }
    44.4% { transform: translate(195px, 745px) scale(-1.15, 0.9) rotate(360deg); }
    45.6% { transform: translate(195px, 745px) scale(-0.9, 1.1) rotate(360deg); }
    46.8% { transform: translate(195px, 745px) scale(-1, 1) rotate(360deg); }
    49.8% { transform: translate(195px, 745px) scale(-1, 1) rotate(360deg); }
    51% { transform: translate(400px, 600px) scale(0.85, 0.85) rotate(372deg); }
    52.2% { transform: translate(400px, 600px) scale(0.85, 0.85) rotate(348deg); }
    53.4% { transform: translate(400px, 600px) scale(0.85, 0.85) rotate(360deg); }
    57.6% { transform: translate(340px, 683px) scale(1, 1) rotate(360deg); opacity: 1; }
    60% { transform: translate(340px, 840px) scale(1, 1) rotate(360deg); }
    65% { transform: translate(1250px, 840px) scale(1, 1) rotate(360deg); }
    68% { transform: translate(1250px, 663px) scale(1, 1) rotate(360deg); }
    73% { transform: translate(1400px, 650px) scale(1, 1) rotate(360deg); }
    74% { transform: translate(1400px, 650px) scale(-1, 1) rotate(360deg); }
    78% { transform: translate(1325px, 663px) scale(-1, 1) rotate(360deg); }
    80% { transform: translate(1325px, 840px) scale(-1, 1) rotate(360deg); }
    81.5% { transform: translate(1325px, 698px) scale(-1, 1) rotate(360deg); }
    82.5% { transform: translate(1325px, 698px) scale(1, 1) rotate(360deg); }
    83.3% { transform: translate(1325px, 840px) scale(1, 1) rotate(360deg); }
    84% { transform: translate(1155px, 840px) scale(-1, 1) rotate(360deg); }
    84.8% { transform: translate(1155px, 708px) scale(-1, 1) rotate(360deg); }
    85.6% { transform: translate(1155px, 708px) scale(1, 1) rotate(360deg); }
    86.2% { transform: translate(1155px, 708px) scale(-1, 1) rotate(360deg); }
    86.8% { transform: translate(1155px, 840px) scale(-1, 1) rotate(360deg); }
    87.5% { transform: translate(1325px, 840px) scale(1, 1) rotate(360deg); }
    88.2% { transform: translate(1325px, 698px) scale(1, 1) rotate(360deg); }
    88.8% { transform: translate(1325px, 698px) scale(-1, 1) rotate(360deg); }
    89.5% { transform: translate(1325px, 698px) scale(1, 1) rotate(360deg); }
    90.2% { transform: translate(1325px, 840px) scale(1, 1) rotate(360deg); }
    90.8% { transform: translate(1460px, 840px) scale(1, 1) rotate(360deg); }
    91.8% { transform: translate(1460px, 620px) scale(1, 1) rotate(360deg); }
    93% { transform: translate(1490px, 560px) scale(1, 1) rotate(540deg); }
    95% { transform: translate(1460px, 620px) scale(1, 1) rotate(720deg); }
    97% { transform: translate(1400px, 700px) scale(-1, 1) rotate(720deg); }
    98.5% { transform: translate(1400px, 840px) scale(-1, 1) rotate(720deg); opacity: 1; }
    99.5% { transform: translate(1400px, 840px) scale(-1, 1) rotate(720deg); opacity: 0; }
    100% { transform: translate(340px, 683px) scale(1, 1) rotate(0deg); opacity: 0; }
  }
  @keyframes bob { 0%, 100% { transform: translate(0, 0) rotate(-3deg); } 50% { transform: translate(0, -14px) rotate(3deg); } }
  @keyframes hem { 0%, 100% { transform: skewX(-6deg); } 50% { transform: skewX(6deg); } }
  @keyframes cloud { from { transform: translateX(-500px); } to { transform: translateX(2100px); } }
  @keyframes wisp { 0%, 100% { transform: translate(0, 0); opacity: 0.2; } 25% { transform: translate(40px, -25px); opacity: 0.8; } 50% { transform: translate(90px, -5px); opacity: 0.5; } 75% { transform: translate(40px, 15px); opacity: 0.8; } }
  @media (prefers-color-scheme: light) {
    .sky { display: none; }
    .sky-day { display: inline; fill: url(#skyDay); }
    .crater { opacity: 0.2; }
    .cloud { fill: #f2f0ea; opacity: 0.7; }
    .tree, .fence { stroke: #9a978f; }
    .rim { opacity: 0; }
    .wisp, .ghost, .boo { display: none; }
    .critter { fill: #9a978f; }
    .critter-line { stroke: #9a978f; }
    .caw, .hoot { stroke: #6f6c66; }
    .bone { stroke: #8f8b83; }
    .moon { fill: #f4f1e8; }
    .halo { opacity: 0.6; animation: none; }
    .star, .sparkle, .shoot { display: none; }
    .bat { fill: #6f6c66; }
    .hill-far { fill: #c9c6bf; }
    .hill-near { fill: #b8b5ae; }
    .stone { fill: #a19e97; }
    .ember { opacity: 0.35; }
    .fog { opacity: 0.5; }
    .fog-stop { stop-color: #ffffff; }
    .fog2 { opacity: 0.4; }
  }
</style>
<defs>
  <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#07090e"/>
    <stop offset="0.6" stop-color="#111725"/>
    <stop offset="1" stop-color="#1a2030"/>
  </linearGradient>
  <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#cfd2d6"/>
    <stop offset="1" stop-color="#e6e0d4"/>
  </linearGradient>
  <radialGradient id="emberGlow">
    <stop offset="0" stop-color="#ffb15c" stop-opacity="0.6"/>
    <stop offset="1" stop-color="#d9822b" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="moonGlow">
    <stop offset="0.3" stop-color="#e9e3cf" stop-opacity="0.5"/>
    <stop offset="0.55" stop-color="#e9e3cf" stop-opacity="0.12"/>
    <stop offset="1" stop-color="#e9e3cf" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="fogFade">
    <stop class="fog-stop" offset="0.2" stop-opacity="1"/>
    <stop class="fog-stop" offset="1" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="ghostGlow">
    <stop offset="0" stop-color="#d8eef0" stop-opacity="0.22"/>
    <stop offset="1" stop-color="#d8eef0" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="wispGlow">
    <stop offset="0" stop-color="#9fe0c8" stop-opacity="0.55"/>
    <stop offset="1" stop-color="#5fb39a" stop-opacity="0"/>
  </radialGradient>
</defs>
<rect class="sky" width="1600" height="1000"/>
<rect class="sky-day" width="1600" height="1000"/>
<!-- stars -->
<circle class="star" cx="120" cy="90" r="2.5"/>
<circle class="star s2" cx="300" cy="180" r="2"/>
<circle class="star s3" cx="460" cy="70" r="2.5"/>
<circle class="star s4" cx="640" cy="150" r="2"/>
<circle class="star s2" cx="820" cy="50" r="2"/>
<circle class="star s4" cx="980" cy="120" r="2"/>
<circle class="star" cx="1120" cy="60" r="2.5"/>
<circle class="star s3" cx="1500" cy="230" r="2"/>
<circle class="star s2" cx="60" cy="300" r="2"/>
<circle class="star s3" cx="220" cy="380" r="1.5"/>
<circle class="star s4" cx="1220" cy="300" r="1.5"/>
<circle class="star" cx="1560" cy="90" r="2"/>
<circle class="star s2" cx="730" cy="330" r="1.5"/>
<!-- four point sparkles -->
<path class="sparkle" d="M380 260 L384 274 L398 278 L384 282 L380 296 L376 282 L362 278 L376 274 Z"/>
<path class="sparkle sp2" d="M1060 230 L1063 241 L1074 244 L1063 247 L1060 258 L1057 247 L1046 244 L1057 241 Z"/>
<!-- shooting stars -->
<line class="shoot" x1="1250" y1="60" x2="1330" y2="20"/>
<line class="shoot shoot2" x1="700" y1="90" x2="770" y2="55"/>
<!-- moon -->
<circle class="halo" cx="1360" cy="170" r="190"/>
<circle class="moon" cx="1360" cy="170" r="62"/>
<circle class="crater" cx="1342" cy="150" r="11"/>
<circle class="crater" cx="1378" cy="188" r="8"/>
<circle class="crater" cx="1385" cy="148" r="5"/>
<circle class="crater" cx="1340" cy="192" r="4"/>
<!-- a thin cloud drifting past -->
<path class="cloud" d="M0 210 Q40 185 90 195 Q130 170 180 190 Q230 180 260 205 Q200 222 120 218 Q50 224 0 210 Z"/>
<!-- bats -->
<g class="bat" transform="translate(-200 -200)"><g class="bat-swoop"><g class="wing"><path d="M0 0 Q-14 -12 -28 -4 Q-20 0 -16 6 Q-8 2 0 6 Q8 2 16 6 Q20 0 28 -4 Q14 -12 0 0 Z"/></g></g></g>
<g class="bat bat2" transform="translate(-200 -200)"><g class="bat-swoop"><g class="wing"><path d="M0 0 Q-10 -9 -20 -3 Q-14 0 -11 4 Q-6 1 0 4 Q6 1 11 4 Q14 0 20 -3 Q10 -9 0 0 Z"/></g></g></g>
<!-- hills -->
<path class="hill-far" d="M0 720 Q300 640 620 700 T1200 680 T1600 650 V1000 H0 Z"/>
<!-- a dead tree on the far hill -->
<path class="tree" stroke-width="11" d="M418 810 Q412 700 428 590"/>
<path class="tree" stroke-width="6" d="M416 790 Q398 800 384 812 M420 792 Q440 800 456 812"/>
<path class="tree" stroke-width="5" d="M426 620 Q456 600 474 566 M422 646 Q392 628 378 598 M428 592 Q420 560 436 536 M466 578 Q484 570 494 552 M384 606 Q366 600 356 586"/>
<!-- a bat roosting upside down under a branch -->
<g class="roost-bat" transform="translate(403 632)">
  <g class="roost-hang"><g class="roost-sway">
    <path class="critter" d="M0 0 Q-7 6 -6 16 Q0 23 6 16 Q7 6 0 0 Z M-3 20 L-5 26 L-1 21 Z M3 20 L5 26 L1 21 Z"/>
  </g></g>
  <g class="roost-fly"><g class="wing"><path class="critter" d="M0 0 Q-12 -10 -24 -3 Q-17 0 -14 5 Q-7 2 0 5 Q7 2 14 5 Q17 0 24 -3 Q12 -10 0 0 Z"/></g></g>
</g>
<!-- a skeleton hand, rising from the right hand graves now and then -->
<g class="hand" transform="translate(0 70)"><g class="hand-wave">
  <path class="bone" d="M1240 830 V786 M1240 786 L1228 760 M1236 784 L1232 752 M1240 784 L1241 750 M1244 785 L1250 754 M1238 790 L1222 776"/>
</g></g>
<g transform="translate(-1190 26)"><g class="hand2" transform="translate(0 70)"><g class="hand2-grab">
  <path class="bone" d="M1240 830 V786 M1240 786 L1228 760 M1236 784 L1232 752 M1240 784 L1241 750 M1244 785 L1250 754 M1238 790 L1222 776"/>
</g></g></g>
<!-- a ghost, behind the near hill and graves so it can hide and peek -->
<g class="ghost" transform="translate(340 683)"><g class="ghost-body"><g transform="translate(0 37)">
  <ellipse class="ghost-glow" cx="0" cy="-30" rx="60" ry="70"/>
  <path class="ghost-sheet" d="M-24 0 V-46 Q-24 -74 0 -74 Q24 -74 24 -46 V0 Z"/>
  <path class="ghost-sheet ghost-hem" d="M-24 -1 L-24 6 Q-18 14 -12 6 Q-6 -2 0 8 Q6 16 12 6 Q18 -2 24 8 L24 -1 Z"/>
  <g class="ghost-face">
    <ellipse class="ghost-eye" cx="-8" cy="-50" rx="3.5" ry="5"/>
    <ellipse class="ghost-eye" cx="8" cy="-50" rx="3.5" ry="5"/>
  </g>
  <ellipse class="ghost-eye" cx="0" cy="-36" rx="4" ry="3"/>
</g></g></g>
<path class="hill-near" d="M0 820 Q260 760 520 800 T1100 790 T1600 760 V1000 H0 Z"/>
<!-- iron fence along the near hill -->
<path class="fence" d="M20 806 L360 790 M20 780 L360 766 M40 812 V770 M80 810 V768 M120 808 V766 M160 806 V764 M200 803 V762 M240 801 V760 M280 799 V758 M320 796 V756 M1180 784 L1590 762 M1180 762 L1590 740 M1200 784 V746 M1240 782 V744 M1280 780 V742 M1380 775 V737 M1480 770 V732 M1580 764 V726"/>
<!-- left graves -->
<path class="stone" d="M90 800 V730 Q90 700 120 700 Q150 700 150 730 V800 Z"/>
<path class="stone" d="M200 795 V700 H214 V730 H236 V744 H214 V795 Z"/>
<path class="stone" d="M280 805 V745 Q280 725 300 725 Q320 725 320 745 V805 Z"/>
<!-- right graves and a crooked spire -->
<path class="stone" d="M1130 795 V728 Q1130 700 1155 700 Q1180 700 1180 728 V795 Z"/>
<path class="stone" d="M1300 780 V715 Q1300 690 1325 690 Q1350 690 1350 715 V780 Z"/>
<path class="stone" d="M1420 770 V680 H1434 V710 H1456 V724 H1434 V770 Z"/>
<path class="stone" d="M1500 770 V600 L1525 520 L1550 600 V770 Z"/>
<!-- an owl: the tree branch, the spire and the cross -->
<g class="owl-route" transform="translate(452 572)">
  <g class="owl-air">
    <path class="critter flap" d="M-10 -2 Q-34 -22 -46 -6 Q-30 -8 -10 6 Z M10 -2 Q34 -22 46 -6 Q30 -8 10 6 Z"/>
  </g>
  <g class="owl-tilt"><g class="owl-puff">
    <path class="critter" d="M-13 26 Q-16 6 -11 -4 L-13 -16 L-5 -9 Q0 -11 5 -9 L13 -16 L11 -4 Q16 6 13 26 Z"/>
    <g class="owl-back"><g class="owl-sleepy"><g class="owl-eyes">
      <circle class="owl-eye" cx="-5" cy="-2" r="3.5"/>
      <g class="owl-wink"><circle class="owl-eye" cx="5" cy="-2" r="3.5"/></g>
    </g></g></g>
  </g></g>
  <path class="hoot" d="M17 -14 Q21 -19 25 -14 M20 -22 Q25 -28 30 -22"/>
</g>
<!-- a crow: the grave tops and a fence post -->
<g class="crow-route" transform="translate(300 723)"><g class="crow"><g class="crow-turn">
  <path class="critter" d="M-14 -2 Q-12 -14 2 -14 Q12 -14 14 -6 L24 -2 L12 -2 Q8 2 -2 2 Z"/>
  <g class="crow-rest"><path class="critter crow-wing" d="M-6 -10 Q-22 -12 -26 -4 Q-16 -4 -4 -2 Z"/></g>
  <g class="crow-air"><path class="critter flap" d="M-8 -10 Q-18 -40 -34 -34 Q-22 -22 -2 -8 Z"/></g>
  <path class="critter-line" d="M-12 -2 L-16 4 M-4 0 V6"/>
  <g class="crow-head">
    <circle class="critter" cx="10" cy="-18" r="7"/>
    <path class="critter" d="M15 -20 L25 -18 L15 -17 Z"/>
    <path class="critter crow-jaw" d="M15 -17 L24 -16.5 L15 -15 Z"/>
    <circle class="crow-eye" cx="12" cy="-19" r="1.4"/>
    <path class="caw" d="M29 -24 L35 -28 M30 -18 L37 -18 M29 -12 L35 -8"/>
  </g>
</g></g></g>
<!-- moonlight on the stone tops -->
<path class="rim" d="M90 730 Q90 700 120 700 Q150 700 150 730"/>
<path class="rim" d="M1130 728 Q1130 700 1155 700 Q1180 700 1180 728"/>
<path class="rim" d="M1300 715 Q1300 690 1325 690 Q1350 690 1350 715"/>
<path class="rim" d="M1525 520 L1550 600"/>
<!-- grave candles -->
<g class="snuff">
  <circle class="candle-glow" cx="160" cy="790" r="34"/>
  <circle class="ember" cx="160" cy="792" r="5"/>
</g>
<circle class="candle-glow" cx="1365" cy="770" r="34"/>
<circle class="ember" cx="1365" cy="772" r="5"/>
<!-- the ghost says boo -->
<g class="boo" transform="translate(340 530)">
  <path class="boo-bubble" d="M0 14 Q0 0 14 0 H96 Q110 0 110 14 V36 Q110 50 96 50 H30 L12 66 L16 50 H14 Q0 50 0 36 Z"/>
  <path class="boo-text" d="M16 13 V37 M16 13 H23 Q29 13 29 19 Q29 25 23 25 H16 M23 25 Q30 25 30 31 Q30 37 23 37 H16"/>
  <ellipse class="boo-text" cx="45" cy="25" rx="7" ry="12"/>
  <ellipse class="boo-text" cx="66" cy="25" rx="7" ry="12"/>
  <path class="boo-text" d="M84 13 V30 M84 37 V37.5"/>
</g>
<!-- will o the wisps -->
<g class="wisp"><circle cx="230" cy="740" r="26"/><circle class="wisp-core" cx="230" cy="740" r="3"/></g>
<g class="wisp wisp2"><circle cx="1210" cy="720" r="22"/><circle class="wisp-core" cx="1210" cy="720" r="2.5"/></g>
<!-- fog -->
<ellipse class="fog" cx="400" cy="820" rx="700" ry="70"/>
<ellipse class="fog fog2" cx="1200" cy="760" rx="650" ry="60"/>
</svg>`

// Which plugin last drew the backdrop; another theme plugin can paint over ours.
let backdropOwner = ''

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'graveyard', glass: { blur: 10, opacity: 0.62 } },
}

// Remembered across sessions: true once the person turns the graveyard off.
const OFF_KEY = 'off'

// Take the backdrop back when another theme plugin painted over it,
// unless the person turned the graveyard off.
async function reclaim($: EngineInterface): Promise<void> {
  if (backdropOwner === '' || backdropOwner.startsWith('grave-theme')) {
    return
  }

  if ((await $.store.get(OFF_KEY)) === true) {
    return
  }
  backdropOwner = ''
  await $.theme.set(BASE)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'grave',
      description: 'Graveyard theme: /grave on or /grave off',
    })
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    if ((await $.store.get(OFF_KEY)) !== true) {
      const set = await $.theme.set(BASE)

      if (!set.isDrawn) {
        $.ui.status(set.reason)
      }
    }

    return next(e)
  })

  on('command.run', { command: 'grave' }, async ($, e) => {
    const word = e.args.trim().toLowerCase()

    if (word === 'off') {
      await $.store.set(OFF_KEY, true)
      await $.theme.clear()

      return { text: 'Graveyard theme off. /grave on brings it back.' }
    }
    await $.store.set(OFF_KEY, false)
    await $.theme.set(BASE)

    return { text: 'Graveyard theme on.' }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    // Note who owns the backdrop, so a turn hook can take it back.
    backdropOwner = e.props.plugin

    if (!e.props.plugin.startsWith('grave-theme')) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A moonlit graveyard with drifting fog" />
  })

  // Guard the graveyard: while it's on, another plugin can neither paint its
  // own theme over it nor clear it. /grave off lets them through again.
  on('theme.set', async ($, e, next) => {
    const isOurs = e.backdrop !== undefined && 'scene' in e.backdrop && e.backdrop.scene === 'graveyard'
    const isOff = await $.store.get(OFF_KEY).then(value => value === true).catch(() => true)

    if (isOurs || isOff) {
      return next(e)
    }

    return { deny: 'The graveyard theme is on; type /grave off to use another theme.' }
  })

  on('theme.clear', async ($, e, next) => {
    const isOff = await $.store.get(OFF_KEY).then(value => value === true).catch(() => true)

    if (isOff) {
      return next(e)
    }

    return { deny: 'The graveyard theme is on; type /grave off to clear it.' }
  })

  on('turn.start', async ($, e, next) => {
    await reclaim($)

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const done = await next(e)
    await reclaim($)

    return done
  })
}
