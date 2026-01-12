export function formatProjectDate(dateString?: string): string {
  if (!dateString) return "";
  
  const parts = dateString.split(".");
  if (parts.length === 3) {
    const day = parts[0];
    const month = parts[1];
    const year = parts[2];
    const yearShort = year.slice(-2);
    return `${day}.${month}.${yearShort}`;
  }
  
  return dateString;
}