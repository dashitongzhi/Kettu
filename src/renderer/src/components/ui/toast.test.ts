import { describe, expect, it } from 'vitest'
import { computeToastFrameStyle } from './toast'

describe('computeToastFrameStyle', () => {
  const area = { left: 240, top: 48, width: 960, height: 720, bottom: 768 }

  it('anchors bottom positions above the lowest active floor element', () => {
    expect(computeToastFrameStyle(area, [680, 640], 'bottom-center')).toEqual({
      inset: '640px auto auto 240px',
      width: '960px',
      height: '0px',
    })
    expect(computeToastFrameStyle(area, [680], 'bottom-right')).toEqual({
      inset: '680px auto auto 240px',
      width: '960px',
      height: '0px',
    })
  })

  it('keeps minimum vertical room when floors crowd the top of the area', () => {
    expect(computeToastFrameStyle(area, [100], 'bottom-left')).toEqual({
      inset: '208px auto auto 240px',
      width: '960px',
      height: '0px',
    })
  })

  it('anchors top-right to the top of the area without floor clearance', () => {
    expect(computeToastFrameStyle(area, [640], 'top-right')).toEqual({
      inset: '48px auto auto 240px',
      width: '960px',
      height: '0px',
    })
  })

  it('falls back to viewport edge anchors when no area is mounted', () => {
    expect(computeToastFrameStyle(null, [], 'bottom-right')).toEqual({
      inset: 'auto 0 0 0',
      width: '',
      height: '0px',
    })
    expect(computeToastFrameStyle(null, [], 'top-right')).toEqual({
      inset: '0 0 auto 0',
      width: '',
      height: '0px',
    })
  })
})
