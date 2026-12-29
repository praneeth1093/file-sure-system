
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  if (!dateString) {
    return 'Not available';
  }

  const date = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return 'Not available';
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatCompanyNumber(value: string): string {
  return value.trim().toUpperCase();
}

export function formatCompanyStatus(status: string): string {
  return status
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}
