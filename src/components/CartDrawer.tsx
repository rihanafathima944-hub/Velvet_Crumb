import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_INFO } from '../data/menu';
import type { CartItem } from '../types';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

type FulfillmentMethod = 'pickup' | 'delivery';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmationRef) {
          setConfirmationRef(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, confirmationRef, onClose]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const qualifiesFreeDelivery = subtotal >= STORE_INFO.freeDeliveryThreshold;
  const deliveryCharge =
    fulfillment === 'delivery' && !qualifiesFreeDelivery && items.length > 0
      ? STORE_INFO.deliveryFee
      : 0;
  const total = subtotal + deliveryCharge;
  const remainingForFreeDelivery = Math.max(
    0,
    STORE_INFO.freeDeliveryThreshold - subtotal
  );

  const orderSummaryText = useMemo(() => {
    const lines = [
      `Hello Velvet Crumb, I would like to place an order${
        confirmationRef ? ` (Ref: ${confirmationRef})` : ''
      }:`,
      '',
      ...items.map(
        (item) =>
          `• ${item.quantity}x ${item.name} — $${(
            item.price * item.quantity
          ).toFixed(2)}`
      ),
      '',
      `Fulfillment: ${
        fulfillment === 'pickup' ? 'In-Store Pickup' : 'Local Delivery'
      }`,
      `Subtotal: $${subtotal.toFixed(2)}`,
      ...(fulfillment === 'delivery'
        ? [
            `Delivery: ${
              deliveryCharge === 0 ? 'Complimentary' : `$${deliveryCharge.toFixed(2)}`
            }`,
          ]
        : []),
      `Total: $${total.toFixed(2)}`,
    ];

    if (customerName.trim()) {
      lines.push('', `Name: ${customerName.trim()}`);
    }
    if (orderNote.trim()) {
      lines.push(`Note: ${orderNote.trim()}`);
    }
    return lines.join('\n');
  }, [
    items,
    fulfillment,
    subtotal,
    deliveryCharge,
    total,
    customerName,
    orderNote,
    confirmationRef,
  ]);

  const whatsappHref = useMemo(() => {
    const encoded = encodeURIComponent(orderSummaryText);
    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encoded}`;
  }, [orderSummaryText]);

  const handleConfirmOrder = () => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmationRef(`VC-${randomCode}`);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleFinishConfirmedOrder = () => {
    onClearCart();
    setConfirmationRef(null);
    setCustomerName('');
    setOrderNote('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#2C1E18]/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full flex flex-col border-l border-[#2C1E18]/15 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#2C1E18]/10 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-serif text-[28px] font-semibold text-[#2C1E18] leading-none">
              Your order
            </h2>
            <span className="text-xs text-[#6F5B52] tabular-nums">
              {items.reduce((acc, i) => acc + i.quantity, 0)} items
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm text-[#2C1E18] hover:bg-[#2C1E18]/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        {/* Empty Cart */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <ShoppingBag
              className="w-9 h-9 stroke-[1.25] text-[#C5A059] mb-4"
              aria-hidden="true"
            />
            <p className="font-serif text-2xl font-semibold text-[#2C1E18] mb-2">
              Your bag is empty
            </p>
            <p className="text-sm leading-relaxed text-[#544038] mb-6 max-w-xs">
              Explore our freshly baked cakes, laminated pastries, and seasonal tarts to begin your order.
            </p>
            <a
              href="#menu"
              onClick={onClose}
              className="inline-flex items-center justify-center px-6 py-3 min-h-[42px] rounded-sm bg-[#2C1E18] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2C24] transition-colors"
            >
              Browse Menu
            </a>
          </div>
        ) : (
          <>
            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto drawer-scroll px-6 py-5 space-y-6">
              {/* Delivery progress bar */}
              {fulfillment === 'delivery' && (
                <div className="pb-4 border-b border-[#2C1E18]/10">
                  <p className="text-xs text-[#544038] mb-2">
                    {qualifiesFreeDelivery
                      ? 'Your order qualifies for complimentary local delivery.'
                      : `Add $${remainingForFreeDelivery.toFixed(
                          2
                        )} more for complimentary local delivery.`}
                  </p>
                  <div className="w-full h-1 bg-[#E7DEC9] overflow-hidden rounded-sm">
                    <div
                      className="h-full bg-[#C5A059] transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          (subtotal / STORE_INFO.freeDeliveryThreshold) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Cart Items */}
              <ul className="divide-y divide-[#2C1E18]/10">
                {items.map((item) => (
                  <li key={item.id} className="py-4 first:pt-0 flex gap-4">
                    <div className="w-18 h-18 rounded-sm overflow-hidden bg-[#F3EDE3] border border-[#2C1E18]/8 shrink-0 flex items-center justify-center">
                      {item.image ? (
                        <SmartImage
                          src={item.image}
                          alt={item.name}
                          label={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-serif text-xl font-semibold text-[#7D5D20]">
                          {item.name
                            .split(' ')
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join('')}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-serif text-[18px] font-semibold text-[#2C1E18] leading-tight truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#6F5B52] mt-0.5 tabular-nums">
                            {item.category} · ${item.price.toFixed(2)} each
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-[#6F5B52] hover:text-[#8E2A2A] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3 mt-3">
                        <div className="inline-flex items-center border border-[#2C1E18]/20 rounded-sm bg-[#FAF7F2]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#2C1E18] hover:bg-[#F3EDE3] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#2C1E18]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#2C1E18] hover:bg-[#F3EDE3] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#2C1E18] tabular-nums">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Fulfillment Toggle & Optional Details */}
              <div className="pt-4 border-t border-[#2C1E18]/10 space-y-4">
                <div>
                  <span className="block text-xs font-medium text-[#544038] mb-2">
                    Fulfillment
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-sm bg-[#F3EDE3] border border-[#2C1E18]/8">
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      aria-pressed={fulfillment === 'pickup'}
                      className={`py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'bg-[#FAF7F2] text-[#2C1E18] shadow-xs'
                          : 'text-[#6F5B52] hover:text-[#2C1E18]'
                      }`}
                    >
                      In-Store Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      aria-pressed={fulfillment === 'delivery'}
                      className={`py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'bg-[#FAF7F2] text-[#2C1E18] shadow-xs'
                          : 'text-[#6F5B52] hover:text-[#2C1E18]'
                      }`}
                    >
                      Local Delivery
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cart-customer-name"
                    className="block text-xs font-medium text-[#544038] mb-1.5"
                  >
                    Name (optional)
                  </label>
                  <input
                    id="cart-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Claire Moreau"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#2C1E18]/18 rounded-sm text-[#2C1E18] placeholder:text-[#6F5B52]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-order-note"
                    className="block text-xs font-medium text-[#544038] mb-1.5"
                  >
                    Pickup time or gift note (optional)
                  </label>
                  <input
                    id="cart-order-note"
                    type="text"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Ready around 4:00 PM, add candle"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#2C1E18]/18 rounded-sm text-[#2C1E18] placeholder:text-[#6F5B52]/60"
                  />
                </div>
              </div>
            </div>

            {/* Footer Totals & Checkout */}
            <div className="px-6 py-5 bg-[#F3EDE3]/80 border-t border-[#2C1E18]/12 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#544038]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                {fulfillment === 'delivery' && (
                  <div className="flex justify-between text-[#544038]">
                    <span>Local delivery</span>
                    <span className="tabular-nums">
                      {deliveryCharge === 0
                        ? 'Complimentary'
                        : `$${deliveryCharge.toFixed(2)}`}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[16px] font-semibold text-[#2C1E18] pt-2 border-t border-[#2C1E18]/10">
                  <span>Total</span>
                  <span className="tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[46px] rounded-sm bg-[#2C1E18] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2C24] active:scale-[0.99] transition-all"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.75] text-[#C5A059]" aria-hidden="true" />
                  <span>Place Order via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleConfirmOrder}
                  className="w-full inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] rounded-sm border border-[#2C1E18]/25 bg-[#FAF7F2] text-[#2C1E18] text-xs font-medium hover:border-[#C5A059] hover:text-[#7D5D20] transition-colors cursor-pointer"
                >
                  Confirm Order Summary
                </button>
              </div>
            </div>
          </>
        )}
      </aside>

      {/* Order Confirmation Modal */}
      {confirmationRef && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-[#2C1E18]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Order confirmation"
        >
          <div className="w-full max-w-md bg-[#FAF7F2] border border-[#C5A059]/50 rounded-sm p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#7D5D20] mb-1">
                  Order Reference · {confirmationRef}
                </p>
                <h3 className="font-serif text-[30px] font-semibold text-[#2C1E18] leading-tight">
                  Ready to send
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setConfirmationRef(null)}
                aria-label="Close confirmation modal"
                className="p-1.5 text-[#544038] hover:text-[#2C1E18] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-[#544038] mb-5 leading-relaxed">
              Your dessert selection has been prepared below. Forward it via WhatsApp or copy the summary to confirm pickup with our kitchen.
            </p>

            <div className="bg-[#F3EDE3] rounded-sm p-4 border border-[#2C1E18]/8 mb-5 max-h-52 overflow-y-auto drawer-scroll">
              <ul className="space-y-1.5 text-sm text-[#2C1E18]">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between gap-3">
                    <span className="truncate">
                      {item.quantity}× {item.name}
                    </span>
                    <span className="tabular-nums font-medium shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-[#2C1E18]/12 flex justify-between text-sm font-semibold text-[#2C1E18]">
                <span>
                  Total ({fulfillment === 'pickup' ? 'Pickup' : 'Delivery'})
                </span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-[#2C1E18] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2C24] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-sm border border-[#2C1E18]/25 text-xs font-medium text-[#2C1E18] hover:border-[#2C1E18] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#7D5D20]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleFinishConfirmedOrder}
                  className="inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] rounded-sm bg-[#C5A059]/20 text-xs font-medium text-[#2C1E18] hover:bg-[#C5A059]/35 transition-colors cursor-pointer"
                >
                  Clear Cart &amp; Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
