import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function generateWhatsAppLink(
  businessNumber: string,
  cartItems: { name: string; color: string; price: number; quantity: number }[],
  total: number
) {
  let message = "Hello! I'd like to place an order:\n\n";

  cartItems.forEach((item) => {
    message += `${item.quantity}x ${item.name} (${item.color}) - $${item.price * item.quantity}\n`;
  });

  message += `\nTotal: $${total}\n`;
  message += "\nOrder from Classic Tote website";

  const encodedMessage = encodeURIComponent(message);
  // Remove any non-numeric characters from business number (except +)
  const cleanNumber = businessNumber.replace(/[^\d+]/g, "");
  
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function generateProductInquiryLink(
  businessNumber: string,
  productName: string,
  color: string
) {
  const message = `Hi! I'm interested in the ${productName} in ${color}. Can you provide more details?`;
  const encodedMessage = encodeURIComponent(message);
  const cleanNumber = businessNumber.replace(/[^\d+]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}
