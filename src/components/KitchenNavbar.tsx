"use client";

import { useState, useEffect } from "react";
import {
  ShoppingBag,
  Menu,
  X,
  Minus,
  Plus,
  Trash2,
  Undo2,
  ArrowDownRight,
} from "lucide-react";
import { useOrderStore, computeOrderTotals } from "@/store/order-store";
import { formatRupiah } from "@/data/mcd-data";

const NAV_TICKETS = [
  { id: "burger-layers", label: "Burger" },
  { id: "menu-book", label: "Menu" },
  { id: "range", label: "Pilihan" },
  { id: "offers", label: "Promo" },
];

export default function KitchenNavbar() {
  const {
    items,
    activeSection,
    lastAddedTimestamp,
    lastAddedName,
    undoLastAdded,
    updateQty,
    removeItem,
    clearOrder,
  } = useOrderStore();
  const { totalPrice, totalQty } = computeOrderTotals(items);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (!lastAddedTimestamp || !lastAddedName) return;
    const raf = requestAnimationFrame(() => setShowToast(true));
    const t = setTimeout(() => setShowToast(false), 4000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [lastAddedTimestamp, lastAddedName]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    setCartOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Subtle top scrim so hanging tickets never blend into light cards scrolling underneath */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#2B110D]/55 via-[#2B110D]/18 to-transparent" />

      {/* Metallic kitchen ticket rail */}
      <div className="kitchen-rail relative z-10 h-2.5 w-full" />

      <div className="relative z-10 mx-auto flex max-w-[1440px] items-start justify-between px-3 sm:px-6">
        {/* Left: McDonald's Indonesia Stacked Badge */}
        <button
          onClick={() => scrollTo("hero")}
          className="pointer-events-auto group mt-2 flex items-center gap-2 rounded-xl bg-[#2B110D]/20 px-2.5 py-1.5 backdrop-blur-sm transition hover:bg-[#2B110D]/35 cursor-pointer"
          aria-label="Kembali ke atas — McDonald's Indonesia"
        >
          <svg
            className="h-7 w-8 shrink-0"
            viewBox="0 0 120 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14 88C14 38 28 10 40 10C52 10 58 38 60 62C62 38 68 10 80 10C92 10 106 38 106 88"
              stroke="#FFC72C"
              strokeWidth="16"
              strokeLinecap="round"
            />
          </svg>
          <div className="text-left leading-none">
            <div className="font-display text-sm sm:text-base tracking-wide text-[#FAF3E6]">
              MEKDI
            </div>
            <div className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-[#FFC72C]">
              Indonesia
            </div>
          </div>
        </button>

        {/* Center: Desktop Hanging Kitchen Order Tickets */}
        <nav
          className="pointer-events-auto hidden lg:flex items-start gap-1 drop-shadow-[0_6px_10px_rgba(43,17,13,0.42)]"
          aria-label="Navigasi bagian halaman"
        >
          {NAV_TICKETS.map((ticket) => {
            const isActive = activeSection === ticket.id;
            return (
              <button
                key={ticket.id}
                onClick={() => scrollTo(ticket.id)}
                className={`ticket-serrated relative min-w-[92px] px-4 text-xs font-extrabold tracking-tight transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#C81912] text-[#FAF3E6] pt-3 pb-4 shadow-lg"
                    : "bg-[#FAF3E6] text-[#2B110D] pt-2 pb-3 hover:pt-2.5 hover:bg-[#FFF8EB] shadow-md"
                }`}
              >
                {ticket.label}
              </button>
            );
          })}
        </nav>

        {/* Center Mobile Trigger */}
        <button
          onClick={() => {
            setCartOpen(false);
            setMobileOpen((v) => !v);
          }}
          className="pointer-events-auto lg:hidden ticket-serrated bg-[#FAF3E6] px-4 pt-2 pb-3 text-xs font-extrabold text-[#2B110D] shadow-md flex items-center gap-1.5 cursor-pointer"
          aria-expanded={mobileOpen}
          aria-label="Buka menu bagian"
        >
          {mobileOpen ? (
            <X className="h-3.5 w-3.5" />
          ) : (
            <Menu className="h-3.5 w-3.5" />
          )}
          <span>Bagian</span>
        </button>

        {/* Right: Interactive Mini-Cart Order Ticket */}
        <div className="pointer-events-auto relative flex items-start gap-2">
          <button
            onClick={() => {
              setMobileOpen(false);
              setCartOpen((v) => !v);
            }}
            className={`ticket-serrated flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 pt-2 pb-3.5 text-[11px] sm:text-xs font-extrabold drop-shadow-[0_6px_10px_rgba(43,17,13,0.42)] transition-all cursor-pointer ${
              cartOpen || activeSection === "order"
                ? "bg-[#C81912] text-[#FAF3E6]"
                : "bg-[#FAF3E6] text-[#2B110D] hover:bg-[#FFF8EB]"
            }`}
            aria-expanded={cartOpen}
            aria-label="Buka keranjang pesanan cepat"
          >
            <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            <span className="whitespace-nowrap">Keranjang</span>
            {totalQty > 0 && (
              <span
                className={`ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-black tabular-nums ${
                  cartOpen || activeSection === "order"
                    ? "bg-[#FFC72C] text-[#2B110D]"
                    : "bg-[#C81912] text-[#FAF3E6]"
                }`}
              >
                {totalQty}
              </span>
            )}
          </button>

          {/* Hanging Mini Receipt Popover — Cancel / Edit Anytime Without Scrolling Down! */}
          {cartOpen && (
            <div className="receipt-serrated fixed right-3 top-14 sm:absolute sm:right-0 sm:top-12 z-50 w-[calc(100vw-24px)] max-w-[360px] bg-[#FAF3E6] p-4 pb-7 text-[#2B110D] shadow-[0_24px_60px_rgba(20,8,2,0.55)] ring-1 ring-[#2B110D]/15">
              <div className="flex items-center justify-between border-b border-[#2B110D]/15 pb-2.5">
                <div>
                  <div className="font-display text-xl leading-none text-[#2B110D]">
                    Keranjang Cepat
                  </div>
                  <div className="text-[10px] font-bold text-[#2B110D]/60">
                    Ubah atau batalkan pesanan kapan saja
                  </div>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="rounded-full bg-[#2B110D]/10 p-1.5 hover:bg-[#2B110D]/20 cursor-pointer"
                  aria-label="Tutup keranjang cepat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="my-3 max-h-[260px] divide-y divide-dashed divide-[#2B110D]/15 overflow-y-auto pr-1">
                {items.length === 0 ? (
                  <p className="py-6 text-center text-xs font-bold text-[#2B110D]/60">
                    Keranjangmu kosong. Pilih menu favoritmu di halaman!
                  </p>
                ) : (
                  items.map((ci) => (
                    <div
                      key={ci.item.id}
                      className="flex items-center justify-between gap-2 py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-extrabold truncate">
                          {ci.item.shortName}
                        </div>
                        <div className="text-[10px] font-bold text-[#2B110D]/60 tabular-nums">
                          {formatRupiah(ci.item.price * ci.qty)} ·{" "}
                          {Math.round(ci.item.nutrition.kalori * ci.qty)} kkal
                        </div>
                      </div>

                      <div className="flex items-center gap-1 rounded-lg bg-[#EFE0C9] px-1.5 py-1">
                        <button
                          onClick={() => updateQty(ci.item.id, -1)}
                          className="p-0.5 hover:text-[#C81912] cursor-pointer"
                          aria-label={`Kurangi ${ci.item.shortName}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[16px] text-center text-xs font-extrabold tabular-nums">
                          {ci.qty}
                        </span>
                        <button
                          onClick={() => updateQty(ci.item.id, 1)}
                          className="p-0.5 hover:text-[#C81912] cursor-pointer"
                          aria-label={`Tambah ${ci.item.shortName}`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(ci.item.id)}
                        className="rounded-lg p-1.5 text-[#C81912] hover:bg-[#C81912]/10 cursor-pointer"
                        aria-label={`Batalkan ${ci.item.shortName}`}
                        title="Hapus menu ini"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-[#2B110D]/15 pt-3">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-[#2B110D]/70 tabular-nums">
                    Total ({totalQty} item)
                  </span>
                  <span className="font-display text-2xl text-[#2B110D] tabular-nums">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  {items.length > 0 && (
                    <button
                      onClick={clearOrder}
                      className="rounded-xl bg-[#2B110D]/10 px-3 py-2.5 text-[11px] font-extrabold text-[#7A120A] hover:bg-[#2B110D]/18 cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  )}
                  <button
                    onClick={() => scrollTo("order")}
                    disabled={items.length === 0}
                    className="btn-tactile-red flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold disabled:opacity-40 cursor-pointer"
                  >
                    <span>Lanjut Kemas &amp; Pesan</span>
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mx-3 mt-1 rounded-2xl bg-[#FAF3E6] p-3 shadow-2xl border border-[#2B110D]/10">
          <div className="grid grid-cols-2 gap-2">
            {NAV_TICKETS.map((t) => (
              <button
                key={t.id}
                onClick={() => scrollTo(t.id)}
                className={`rounded-xl px-3 py-2.5 text-left text-xs font-extrabold transition ${
                  activeSection === t.id
                    ? "bg-[#C81912] text-[#FAF3E6]"
                    : "bg-[#F3E6D3] text-[#2B110D]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Toast with Instant "Batalkan" (Undo) Button */}
      {showToast && lastAddedName && !cartOpen && (
        <div className="pointer-events-auto fixed right-4 top-16 z-50">
          <div className="flex items-center gap-2.5 rounded-full bg-[#2B110D] py-1.5 pl-4 pr-2 text-xs font-bold text-[#FAF3E6] shadow-2xl ring-1 ring-[#FFC72C]/35">
            <span>
              + <strong className="text-[#FFC72C]">{lastAddedName}</strong> masuk
            </span>
            <button
              onClick={() => {
                undoLastAdded();
                setShowToast(false);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[#C81912] px-2.5 py-1 text-[11px] font-extrabold text-[#FAF3E6] transition hover:bg-[#E0241C] cursor-pointer"
            >
              <Undo2 className="h-3 w-3" />
              <span>Batalkan</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
