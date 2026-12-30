export function formatPrice(price: number): string {
  return `৳${price.toLocaleString("en-BD")}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateOrderNumber(): string {
  const date = new Date();
  const prefix = "AG";
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
  return `${prefix}${year}${month}${random}`;
}

export function getDeliveryCharge(district: string): number {
  const dhakaDistricts = ["Dhaka", "Gazipur", "Narayanganj", "Savar"];
  if (dhakaDistricts.includes(district)) {
    return 80;
  }
  return 130;
}
