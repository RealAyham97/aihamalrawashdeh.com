// What the page's controls tell the 3D engine. One mosaic runs per page and it
// reads these on every frame, so this is a plain object rather than React state.
export const mosaic = {
  /** Fleet scene: 0 counts by brand, 1 shows share of fleet. */
  share: 0,
  /** Fleet scene: index of the brand pointed at, or -1. */
  pick: -1,
  /** Funnel scene: how many tiles to light as people who enquired and who bought. */
  deal: { enquiries: 100, customers: 20 },
  /** Redraw even though nothing is moving. Set by the engine while it runs. */
  wake: () => {},
  /** Knock tiles loose from the middle of the scene. */
  shock: (_power: number) => {},
};
