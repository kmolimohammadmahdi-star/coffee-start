/** تبدیل ارقام لاتین به فارسی */
export function faDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

/** قالب‌بندی قیمت به «۸۰٬۰۰۰ تومان» با ارقام فارسی */
export function formatToman(price: number): string {
  const grouped = price.toLocaleString("en-US").replace(/,/g, "٬");
  return `${faDigits(grouped)} تومان`;
}
