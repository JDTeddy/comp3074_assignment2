export function calculatePay(hours, rate, taxRate) {
  let pay;
  let overtimePay;



  if (hours <= 40) {
    pay = hours * rate;
    overtimePay = 0;
  } else {
    pay = 40 * rate;
    overtimePay = (hours - 40) * rate * 1.5;
  }

  const totalPay = pay + overtimePay;
  const tax = pay * taxRate;

  return { pay, overtimePay, totalPay, tax };
}



export function parseNumber(text) {
  const trimmed = text.trim();
  if (trimmed === '') return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}




export function money(value) {
  return '$' + value.toFixed(2);
}