export function formatNumbers(likes: number): string {
  const formatter = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 1,
  });

  if (likes >= 1_000_000) {
    return `${formatter.format(likes / 1_000_000)}M`;
  }
  if (likes >= 1_000) {
    return `${formatter.format(likes / 1_000)}K`;
  }
  return formatter.format(likes);
}
