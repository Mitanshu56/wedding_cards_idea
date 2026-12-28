/** Front-facing people for the ceremony scenes. */
import { at, beads, circle, ellipse, flower, line, marigold, palette, path, rect, times } from './lib.mjs'

const HAIR = '#2b1712'

/**
 * One person, about 350 tall, with feet at y = 0.
 * pose: "stand", "chair" or "floor". hands: [[x, y], [x, y]] measured like the body, with shoulders near y = -255.
 */
export function person(x, ground, { woman = false, pose = 'stand', cloth, top = cloth, trim = palette.foil, scarf, hands, haldi = false, blossoms = false, turban, skin = palette.skin, scale = 1, flip = false }) {
  const drop = { stand: 0, chair: 58, floor: 128 }[pose]
  const lower = {
    stand: woman
      ? [path('M-34-182Q-66-90-78-6Q0 14 78-6Q66-90 34-182Z', cloth), path('M-75-24Q0-4 75-24L78-6Q0 14-78-6Z', trim), times(5, (i) => line(`M${-20 + i * 10}-168Q${-38 + i * 19}-90 ${-50 + i * 25}-26`, '#00000018', 4))]
      : [path('M-38-150L-34-8H-6L0-110L6-8H34L38-150Z', '#fff4dc'), ellipse(-20, -4, 20, 9, '#7a3a1a'), ellipse(20, -4, 20, 9, '#7a3a1a')],
    chair: woman
      ? [path('M-36-120Q-80-100-88-8Q0 14 88-8Q80-100 36-120Z', cloth), path('M-86-26Q0-4 86-26L88-8Q0 14-88-8Z', trim), times(5, (i) => line(`M${-20 + i * 10}-104Q${-42 + i * 21}-70 ${-56 + i * 28}-28`, '#00000018', 4))]
      : [path('M-46-104L-42-8H-10L-6-84H6L10-8H42L46-104Z', '#fff4dc'), ellipse(-26, -4, 20, 9, '#7a3a1a'), ellipse(26, -4, 20, 9, '#7a3a1a')],
    floor: [ellipse(0, 0, 92, 12, '#00000025'), path('M-36-56Q-100-44-96-12Q-50 8 0 2Q50 8 96-12Q100-44 36-56Z', woman ? cloth : '#fff4dc'), line('M-84-14Q-20-4 40-34M84-14Q20-4-40-34', woman ? trim : '#d9b77c', 5)],
  }[pose]
  const arm = ([hx, hy], side) => {
    const [sx, sy] = [side * 36, -246]
    const [ex, ey] = [sx + side * 26, Math.max(sy + 50, Math.min(hy + 24, sy + 78))]
    return [
      line(`M${sx} ${sy}Q${ex} ${ey} ${hx} ${hy}`, woman ? skin : top, woman ? 17 : 24),
      woman ? line(`M${sx} ${sy}L${(sx + ex) / 2} ${(sy + ey) / 2}`, top, 25) : '',
      circle(hx, hy, 12, skin),
      woman ? circle(hx + (ex - hx) * 0.14, hy + (ey - hy) * 0.14, 10, 'none', { stroke: '#c93a2a', 'stroke-width': 4 }) : '',
    ]
  }
  const head = at(0, -314, [
    woman && scarf ? path('M-46 6Q-50-54 0-56Q50-54 46 6Q58 60 66 128L38 120Q36 40 30 0H-30Q-36 40-38 120L-66 128Q-58 60-46 6Z', scarf) : '',
    woman && !scarf ? path('M-36-8Q-52 60-40 118Q-20 128-14 60H14Q20 128 40 118Q52 60 36-8Z', HAIR) : '',
    woman ? ellipse(0, -4, 36, 38, HAIR) : ellipse(0, -10, 34, 34, HAIR),
    ellipse(-31, 4, 6, 9, skin), ellipse(31, 4, 6, 9, skin),
    path('M-30-6Q-30 34 0 40Q30 34 30-6Q26-32 0-32Q-26-32-30-6Z', skin),
    path(woman ? 'M-31-2Q-26-26 0-30Q26-26 31-2Q36-40 0-42Q-36-40-31-2Z' : 'M-32-4Q-28-18-14-22Q8-14 32-8Q38-46 0-46Q-38-46-32-4Z', HAIR),
    line('M-20 3Q-13-5-6 3M6 3Q13-5 20 3', '#3a1a10', 3.5), line('M-21-7Q-13-13-6-8M6-8Q13-13 21-7', HAIR, 3),
    line('M0 6Q-4 14 2 15', '#a8683f', 2.5), line('M-10 23Q0 32 10 23', '#a3211b', 4),
    woman ? circle(0, -11, 3.5, '#b3261e') : line('M-9 19Q0 15 9 19', HAIR, 4),
    haldi ? [ellipse(-19, 15, 8, 6, '#ffc21a'), ellipse(19, 15, 8, 6, '#ffc21a'), ellipse(0, -21, 9, 4, '#ffc21a')] : '',
    blossoms ? [times(7, (i) => marigold(-33 + i * 11, -22 - Math.sin((i / 6) * Math.PI) * 17, 7)), flower(-33, 18, 9, { fill: '#fff6dc', core: palette.marigold }), flower(33, 18, 9, { fill: '#fff6dc', core: palette.marigold })] : '',
    turban ? [path('M-40-10Q-52-62 0-68Q52-62 40-10Q0-34-40-10Z', turban), line('M-40-20Q-6-52 36-44M-42-32Q-16-60 20-60', '#ffffff50', 4), circle(0, -36, 7, palette.foil)] : '',
  ])
  return at(x, ground, [
    pose === 'stand' ? ellipse(0, 0, 80, 10, '#00000025') : '',
    lower,
    at(0, drop, [
      woman
        ? [path('M-38-256Q0-270 38-256L32-176H-32Z', top), scarf ? path('M-40-256Q-24-264-12-262Q18-210 36-176L2-172Q-30-214-40-256Z', scarf) : '']
        : [path(`M-42-256Q0-270 42-256L${pose === 'stand' ? '48-104H-48' : '50-160H-50'}Z`, top), line(`M0-250V${pose === 'stand' ? -112 : -166}`, '#00000025', 3), scarf ? path('M-40-257Q-28-262-18-262L-14-140H-36Z', scarf) : ''],
      rect(-10, -284, 20, 28, skin), path('M-16-260Q0-240 16-260Z', skin),
      blossoms ? times(9, (i) => marigold(-28 + i * 7, -252 + Math.sin((i / 8) * Math.PI) * 48, 7)) : beads(-14, -254, 14, -254, 3, 7, trim),
      head, arm(hands[0], -1), arm(hands[1], 1),
    ]),
  ], { scale, flip })
}

export const praying = [[-6, -214], [6, -214]]
