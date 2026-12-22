/** Ad budget to customers. ask and buy are percentages. */
export function funnel(deal: { budget: number; cpc: number; ask: number; buy: number }) {
  const visitors = Math.round(deal.budget / deal.cpc);
  const enquiries = Math.round((visitors * deal.ask) / 100);
  const customers = Math.round((visitors * deal.ask * deal.buy) / 1e4);
  return {
    visitors,
    enquiries,
    customers,
    costEach: customers ? Math.round(deal.budget / customers) : null,
  };
}
