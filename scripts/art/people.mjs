import { at, beads, circle, ellipse, flower, line, palette, path, times } from './lib.mjs'

const turban = (x, y, scale) => at(x, y, [
  path('M34 20Q92 70 70 190Q58 250 74 300Q34 292 30 210Q30 110 4 40Z', '#9c1c17'),
  line('M48 70Q66 150 50 288', palette.foil, 5),
  ellipse(-49, 44, 9, 15, palette.skin), ellipse(49, 44, 9, 15, palette.skin),
  ellipse(0, 40, 47, 60, palette.skin),
  path('M-62 8H62Q60 56 0 66Q-60 56-62 8Z', '#a3211b'),
  path('M-70 26Q-86-54 0-72Q86-54 70 26Q0-2-70 26Z', palette.red),
  line('M-70 8Q-10-50 62-40M-74-10Q-30-60 34-62M-62 22Q20-24 72-12', '#e2683e', 7),
  line('M-70 26Q0-2 70 26', palette.foil, 8),
], { scale })

const butis = (points, size = 9) => points.map(([x, y]) => flower(x, y, size, { petals: 4, fill: palette.foil, core: palette.gold }))

/** Bride and groom walking away, hand in hand. Drawn in a 900 x 1500 box. */
export function coupleWalking() {
  const groom = [
    path('M205 1040L222 1400H288L300 1080L318 1400H384L402 1040Z', '#f3e2c3'),
    line('M228 1300H286M320 1300H378M226 1340H287M319 1340H381M225 1375H288M318 1375H383', '#cfae7f', 4),
    path('M214 1398H290Q296 1444 256 1446Q212 1444 214 1398ZM316 1398H392Q396 1444 352 1446Q312 1444 316 1398Z', palette.maroon),
    // left arm
    path('M172 372Q120 480 116 700Q112 800 134 850L172 846Q176 720 214 560Z', '#ead3a8'),
    ellipse(152, 868, 24, 34, palette.skin),
    // sherwani
    path('M168 368Q222 326 300 324Q378 326 432 368Q440 640 452 1090Q300 1130 148 1090Q160 640 168 368Z', '#f8e6c0'),
    line('M300 340V1100', '#d9b77c', 4),
    line('M300 760V1108', '#b98d4d', 8),
    path('M149 1050Q300 1092 451 1050L452 1090Q300 1130 148 1090Z', palette.gold),
    times(5, (row) => times(5, (col) => circle(196 + col * 52 + (row % 2) * 16, 470 + row * 120, 6, '#d9b06a'))),
    path('M262 262H338V330Q300 350 262 330Z', palette.skin),
    path('M254 312Q300 338 346 312L350 346Q300 368 250 346Z', palette.gold),
    // stole
    path('M176 362Q214 334 258 330Q236 640 226 980L142 970Q150 620 176 362Z', palette.maroon),
    line('M190 372Q166 640 156 960M246 340Q224 640 212 966', palette.foil, 6),
    path('M142 930L228 940L226 980L142 970Z', palette.foil),
    // right arm reaching to the bride
    path('M426 366Q474 470 470 640Q474 760 486 836L450 850Q420 740 408 560Z', '#ead3a8'),
    turban(300, 200, 1.12),
  ]
  const bride = [
    // lehenga
    path('M562 780Q500 1080 436 1420Q640 1476 858 1420Q800 1080 742 780Z', '#a81f1c'),
    times(9, (i) => line(`M${585 + i * 17} 790Q${520 + i * 33} 1120 ${470 + i * 44} 1432`, i % 2 ? '#7f1512' : '#c93a2a', 5)),
    path('M449 1350Q640 1408 846 1350L858 1420Q640 1476 436 1420Z', palette.gold),
    line('M456 1320Q640 1376 838 1320', palette.foil, 6),
    times(11, (i) => flower(478 + i * 34, 1398 + Math.sin((i / 10) * Math.PI) * 28, 15, { petals: 6, fill: palette.maroon, core: palette.foil })),
    // arms
    path('M566 520Q506 640 500 800L488 850L524 866Q560 720 610 620Z', palette.skin),
    path('M742 520Q800 640 806 830L812 880L774 884Q748 740 700 620Z', palette.skin),
    times(5, (i) => line(`M${497 - i * 1.5} ${782 + i * 11}L${536 - i * 3} ${794 + i * 11}M${770 + i} ${806 + i * 11}L${808 + i * 0.5} ${800 + i * 11}`, i % 2 ? palette.red : palette.foil, 8)),
    // odhni
    path('M654 236Q752 238 758 360Q764 440 796 540Q836 760 800 1080Q650 1140 512 1070Q500 760 536 540Q560 440 556 360Q556 238 654 236Z', '#cf2f27'),
    line('M654 262Q590 420 566 700Q552 900 552 1080M654 262Q650 600 652 1106M654 262Q716 420 742 700Q762 900 760 1086', '#a51d1a', 5),
    butis([[610, 420], [700, 420], [596, 560], [656, 530], [716, 560], [590, 700], [652, 680], [722, 700], [586, 850], [652, 830], [728, 850], [600, 980], [656, 970], [716, 980]], 14),
    path('M512 1022Q650 1094 805 1030L800 1080Q650 1140 512 1070Z', palette.foil),
    beads(530, 1062, 786, 1066, 6, 21, palette.maroon),
    line('M556 360Q556 238 654 236Q752 238 758 360Q764 440 796 540', palette.foil, 11),
    line('M556 360Q560 440 536 540Q500 760 512 1040', palette.foil, 11),
    ellipse(655, 318, 46, 34, '#b62720'),
  ]
  const hands = [ellipse(482, 868, 27, 24, palette.skin), line('M466 862Q484 852 502 862M468 874Q484 866 500 874', '#94593a', 4)]
  return [ellipse(300, 1444, 150, 18, '#00000045'), ellipse(646, 1444, 230, 20, '#00000045'), bride, groom, hands]
}

/** Seated pair seen from behind; sits on y = 0, about 520 wide. */
export const coupleSeated = (x, y, scale) => at(x, y, [
  ellipse(0, 6, 300, 26, '#00000030'),
  path('M36-14Q70-70 140-80Q236-70 262-12Q150 22 36-14Z', '#f3e2c3'),
  path('M84-228Q150-262 214-228Q232-130 226-44Q150-14 74-44Q68-130 84-228Z', '#f8e6c0'),
  path('M92-232Q112-246 134-246Q118-130 122-34L78-44Q74-130 92-232Z', palette.maroon),
  line('M126-240Q110-130 114-38', palette.foil, 5),
  turban(150, -300, 0.72),
  path('M-150-350Q-90-350-84-276Q-80-222-46-170Q-10-70 6-10Q-140 34-296-6Q-262-90-240-170Q-212-222-212-276Q-208-350-150-350Z', '#cf2f27'),
  line('M-150-334Q-196-170-220-6M-150-334Q-148-170-146 12M-150-334Q-100-170-60 2', '#a51d1a', 5),
  butis([[-178, -240], [-118, -240], [-200, -150], [-148, -150], [-92, -150], [-226, -62], [-176, -60], [-118, -60], [-64, -62]], 12),
  line('M-296-6Q-262-90-240-170Q-212-222-212-276Q-208-350-150-350Q-90-350-84-276Q-80-222-46-170Q-10-70 6-10Q-140 34-296-6Z', palette.foil, 9),
], { scale })
