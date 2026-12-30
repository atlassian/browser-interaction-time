import BrowserInteractionTime from '../../src/browser-interaction-time'

jest.mock('lodash/throttle', () => ({
  default: jest.requireActual('lodash/throttle'),
  __esModule: true,
}))

describe('destroy()', () => {
  it('removes every event listener it added', () => {
    const added: any[] = []
    const removed: any[] = []
    const capture = (options: any) => !!(options && options.capture)
    const spies = [document, window].map((target: any) => [
      jest
        .spyOn(target, 'addEventListener')
        .mockImplementation((type: any, fn: any, options: any) =>
          added.push([type, fn, capture(options)])
        ),
      jest
        .spyOn(target, 'removeEventListener')
        .mockImplementation((type: any, fn: any, options: any) =>
          removed.push([type, fn, capture(options)])
        ),
    ])

    new BrowserInteractionTime({}).destroy()
    spies.forEach(([add, remove]) => {
      add.mockRestore()
      remove.mockRestore()
    })

    expect(added.length).toBeGreaterThan(0)
    added.forEach((listener) => expect(removed).toContainEqual(listener))
  })
})
