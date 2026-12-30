import BrowserInteractionTime from '../../src/browser-interaction-time'

jest.mock('lodash/throttle', () => ({
  default: jest.requireActual('lodash/throttle'),
  __esModule: true,
}))

describe('unknown names', () => {
  it('getMarks returns undefined', () => {
    expect(new BrowserInteractionTime({}).getMarks('nope')).toBeUndefined()
  })

  it('getMeasures returns undefined', () => {
    expect(new BrowserInteractionTime({}).getMeasures('nope')).toBeUndefined()
  })
})
