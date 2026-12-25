"use client";

import { useState, useRef, useEffect } from "react";
import {
  Check,
  Minus,
  Plus,
  Sparkles,
  RotateCcw,
  MapPin,
  QrCode,
  Building2,
  CreditCard,
  Banknote,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { useOrderStore, computeOrderTotals } from "@/store/order-store";
import { MCD_DRIVE_THRU_OUTLETS, formatRupiah } from "@/data/mcd-data";
import { assetPath } from "@/lib/asset-path";

type PaymentMethodId = "qris" | "va" | "card" | "cod";

const PAYMENT_METHODS: {
  id: PaymentMethodId;
  label: string;
  desc: string;
  badge: string;
}[] = [
  {
    id: "qris",
    label: "QRIS Instan",
    desc: "GoPay, OVO, DANA, ShopeePay, Livin', BCA Mobile",
    badge: "Populer",
  },
  {
    id: "va",
    label: "Virtual Account",
    desc: "Transfer otomatis BCA, Mandiri, BNI, BRI",
    badge: "Otomatis",
  },
  {
    id: "card",
    label: "Kartu Debit / Kredit",
    desc: "Visa, Mastercard, JCB",
    badge: "Aman",
  },
  {
    id: "cod",
    label: "Bayar di Tempat (Tunai)",
    desc: "Bayar tunai ke kurir McDelivery atau loket Drive-Thru",
    badge: "Tunai",
  },
];

export default function OrderPackingSection() {
  const {
    items,
    deliveryMode,
    setDeliveryMode,
    updateQty,
    clearOrder,
  } = useOrderStore();
  const { totalPrice, totalWeight, totalKcal, myMPoints } =
    computeOrderTotals(items);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [selectedOutletId, setSelectedOutletId] = useState(
    MCD_DRIVE_THRU_OUTLETS[0].id
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("qris");
  const [packState, setPackState] = useState<
    "editing" | "payment" | "packing" | "packed"
  >("editing");
  const [checkedCount, setCheckedCount] = useState(0);
  const [orderNumber, setOrderNumber] = useState(264);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const selectedOutlet =
    MCD_DRIVE_THRU_OUTLETS.find((o) => o.id === selectedOutletId) ??
    MCD_DRIVE_THRU_OUTLETS[0];

  const selectedPayment =
    PAYMENT_METHODS.find((p) => p.id === paymentMethod) ?? PAYMENT_METHODS[0];

  const outletCities = Array.from(
    new Set(MCD_DRIVE_THRU_OUTLETS.map((o) => o.city))
  );

  const handleGoToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setPackState("payment");
  };

  const handleConfirmPayment = () => {
    if (items.length === 0) return;

    clearTimers();
    setOrderNumber(Math.floor(200 + Math.random() * 799));
    setPackState("packing");
    setCheckedCount(0);

    // Tick off each item line sequentially before sealing the kraft parcel
    items.forEach((_, idx) => {
      const t = setTimeout(() => {
        setCheckedCount(idx + 1);
      }, (idx + 1) * 320);
      timersRef.current.push(t);
    });

    const finalTimer = setTimeout(() => {
      setPackState("packed");
    }, (items.length + 1) * 320 + 280);
    timersRef.current.push(finalTimer);
  };

  const handleNewOrder = () => {
    clearTimers();
    clearOrder();
    setPackState("editing");
    setCheckedCount(0);
  };

  return (
    <section
      id="order"
      className="wall-plaster relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#C81912] px-4 sm:px-8 pt-24 pb-12"
    >
      <div className="leaf-shadows absolute inset-0 z-0" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-2 items-start lg:items-center gap-3 sm:gap-6 lg:grid-cols-12">
        {/* Left: Clean Studio Order Visual (Side-by-Side with Receipt on Mobile!) */}
        <div className="col-span-1 lg:col-span-4 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[330px]">
            {packState === "editing" || packState === "payment" ? (
              /* Clean, Cohesive Studio Food Showcase Card (zero DIY collage elements) */
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border-[3px] sm:border-[5px] border-[#FAF3E6] bg-[#FAF3E6] shadow-[0_20px_40px_rgba(38,6,4,0.45)] -rotate-1 transition-all duration-500">
                <div className="relative aspect-[4/3.6] sm:aspect-[4/3] w-full overflow-hidden rounded-xl sm:rounded-2xl">
                  <img
                    src={
                      items[0]?.item.image ?? assetPath("/images/hero-paket-hebat.jpg")
                    }
                    alt={items[0]?.item.name ?? "Pesanan McDelivery"}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute left-2 top-2 sm:left-3 sm:top-3 inline-flex items-center gap-1 rounded-full bg-[#C81912] px-2 py-0.5 sm:px-3 sm:py-1 text-[8px] sm:text-[10px] font-black uppercase tracking-wider text-[#FAF3E6] shadow-md">
                    <span>McDelivery</span>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 flex items-end justify-between text-[#FAF3E6]">
                    <div>
                      <div className="text-[8px] sm:text-[10px] font-extrabold uppercase tracking-wider text-[#FFC72C]">
                        Siap Dikemas
                      </div>
                      <div className="font-display text-base sm:text-2xl leading-none">
                        {items.length > 0
                          ? `${items.reduce((s, c) => s + c.qty, 0)} Menu`
                          : "Kosong"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between px-2 pt-2 pb-1 sm:px-3 sm:pt-3 text-[#2B110D]">
                  <span className="text-[10px] sm:text-xs font-extrabold truncate">
                    {deliveryMode === "mcdelivery"
                      ? "Antar Alamat"
                      : selectedOutlet.name}
                  </span>
                  <span className="shrink-0 text-[9px] sm:text-[11px] font-black text-[#C81912] tabular-nums ml-1">
                    ~20m
                  </span>
                </div>
              </div>
            ) : (
              /* Sleek Minimalist Sealed Kraft McDelivery Parcel */
              <div
                className="relative flex h-[220px] sm:h-[320px] w-full flex-col items-center justify-between overflow-hidden rounded-2xl shadow-[0_24px_48px_rgba(38,6,4,0.5)] ring-1 ring-black/15 transition-all duration-500"
                style={{
                  backgroundImage: `url(${assetPath("/images/kraft-paper-texture.png")})`,
                  backgroundSize: "cover",
                }}
              >
                {/* Clean Folded Kraft Envelope Top Flap */}
                <div
                  className="w-full h-16 sm:h-24 shrink-0 border-b-2 border-dashed border-[#6E4017]/35 shadow-[0_8px_16px_rgba(43,17,13,0.22)]"
                  style={{
                    backgroundImage: `url(${assetPath("/images/kraft-paper-texture.png")})`,
                    backgroundSize: "cover",
                    filter: "brightness(0.92)",
                  }}
                />

                {/* Circular McDelivery Order Seal Stamp */}
                <div
                  className={`absolute top-6 sm:top-11 z-20 flex h-16 w-16 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border-[2px] sm:border-[3px] border-dashed border-[#FAF3E6] bg-[#2B110D] text-[#FFC72C] shadow-[0_12px_24px_rgba(0,0,0,0.45)] -rotate-12 transition-all duration-500 ${
                    packState === "packed"
                      ? "scale-100 opacity-100"
                      : "scale-150 opacity-0"
                  }`}
                >
                  <span className="text-[6px] sm:text-[8px] font-black uppercase tracking-widest">
                    DISEGEL
                  </span>
                  <span className="font-display text-xl sm:text-3xl leading-none tabular-nums">
                    #{orderNumber}
                  </span>
                </div>

                {/* Screen-Printed Red Ink Branding */}
                <div className="flex flex-col items-center text-center mix-blend-multiply opacity-90 pt-3">
                  <svg
                    className="h-8 w-10 sm:h-12 sm:w-14"
                    viewBox="0 0 120 96"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14 88C14 38 28 10 40 10C52 10 58 38 60 62C62 38 68 10 80 10C92 10 106 38 106 88"
                      stroke="#B81912"
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="font-display mt-0.5 text-xl sm:text-3xl tracking-wide text-[#B81912]">
                    McDelivery
                  </span>
                </div>

                <div className="pb-2.5 sm:pb-4 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.15em] text-[#5C320E] mix-blend-multiply">
                  {packState === "packed"
                    ? "SIAP ANTAR"
                    : "MENGEMAS..."}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center: Serrated Paper Receipt Slip (Side-by-Side with Photo Card on Mobile!) */}
        <div className="col-span-1 lg:col-span-4 flex justify-center">
          <div className="receipt-serrated w-full max-w-[390px] bg-[#FAF3E6] p-2.5 pb-5 sm:p-6 sm:pb-9 text-[#2B110D] shadow-[0_20px_40px_rgba(43,17,13,0.45)] rotate-1 lg:-rotate-1">
            <div className="flex items-center justify-between border-b-2 border-[#2B110D] pb-2 sm:pb-3">
              <div>
                <div className="font-display text-lg sm:text-2xl leading-none text-[#2B110D]">
                  MEKDI
                </div>
                <div className="text-[8px] sm:text-[10px] font-extrabold uppercase tracking-wider text-[#C81912]">
                  Struk Pesanan
                </div>
              </div>
              <div className="text-right text-[9px] sm:text-xs font-extrabold text-[#2B110D]/70 tabular-nums">
                {packState === "packed" ? `#${orderNumber}` : "Pesanan"}
              </div>
            </div>

            {packState === "packed" && (
              <div className="mt-2 font-display text-lg sm:text-3xl leading-tight text-[#C81912]">
                Sudah dikemas!
              </div>
            )}

            {/* Item Lines — Compact 2-Line Stack on Mobile, Single Row on Desktop */}
            <div className="my-2 sm:my-4 max-h-[175px] sm:max-h-[260px] divide-y divide-dashed divide-[#2B110D]/20 overflow-y-auto pr-0.5 sm:pr-1">
              {items.length === 0 ? (
                <p className="py-5 text-center text-[10px] sm:text-xs font-bold text-[#2B110D]/60">
                  Keranjang kosong.
                </p>
              ) : (
                items.map((ci, idx) => {
                  const isTicked =
                    packState === "packed" || idx < checkedCount;
                  return (
                    <div
                      key={ci.item.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2 py-2"
                    >
                      <div className="flex items-center justify-between sm:justify-start gap-1.5 min-w-0">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {packState === "packing" || packState === "packed" ? (
                            <span
                              className={`flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded border-2 transition ${
                                isTicked
                                  ? "border-[#C81912] bg-[#C81912] text-[#FAF3E6]"
                                  : "border-[#2B110D]/30"
                              }`}
                            >
                              {isTicked && (
                                <Check className="h-3 w-3 stroke-[3]" />
                              )}
                            </span>
                          ) : (
                            <img
                              src={ci.item.image}
                              alt={ci.item.shortName}
                              className="hidden sm:block h-9 w-11 shrink-0 rounded-lg object-cover"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="text-[10px] sm:text-xs font-extrabold truncate">
                              {ci.item.shortName}
                            </div>
                            <div className="hidden sm:block text-[10px] font-bold text-[#2B110D]/60 tabular-nums">
                              {ci.item.weightGrams * ci.qty} g ·{" "}
                              {Math.round(ci.item.nutrition.kalori * ci.qty)} kkal
                            </div>
                          </div>
                        </div>

                        {/* Mobile price on Line 1 right */}
                        <div className="sm:hidden text-[10px] font-extrabold tabular-nums whitespace-nowrap">
                          {formatRupiah(ci.item.price * ci.qty)}
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-2">
                        {packState === "editing" && (
                          <div className="flex items-center gap-1 rounded-md bg-[#F0DFC6] px-1 py-0.5 sm:px-1.5 sm:py-1">
                            <button
                              onClick={() => updateQty(ci.item.id, -1)}
                              className="p-0.5 hover:text-[#C81912] cursor-pointer"
                              aria-label="Kurangi jumlah"
                            >
                              <Minus className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                            </button>
                            <span className="min-w-[14px] text-center text-[10px] sm:text-xs font-extrabold tabular-nums">
                              {ci.qty}
                            </span>
                            <button
                              onClick={() => updateQty(ci.item.id, 1)}
                              className="p-0.5 hover:text-[#C81912] cursor-pointer"
                              aria-label="Tambah jumlah"
                            >
                              <Plus className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                            </button>
                          </div>
                        )}

                        <span className="sm:hidden text-[9px] font-bold text-[#2B110D]/60 tabular-nums">
                          {Math.round(ci.item.nutrition.kalori * ci.qty)} kkal
                        </span>

                        <div className="hidden sm:block text-xs font-extrabold tabular-nums whitespace-nowrap">
                          {formatRupiah(ci.item.price * ci.qty)}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Receipt Totals */}
            <div className="border-t-2 border-[#2B110D] pt-2 sm:pt-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
                <div className="text-[9px] sm:text-xs font-bold text-[#2B110D]/75 tabular-nums">
                  {totalWeight.toLocaleString("id-ID")} g ·{" "}
                  {Math.round(totalKcal).toLocaleString("id-ID")} kkal
                </div>
                <div className="font-display text-xl sm:text-3xl leading-none text-[#2B110D] tabular-nums">
                  {formatRupiah(totalPrice)}
                </div>
              </div>

              {items.length > 0 && (
                <div className="mt-1.5 sm:mt-2 flex items-center gap-1 rounded-lg sm:rounded-xl bg-[#FFC72C]/35 px-2 py-1 sm:px-3 sm:py-1.5 text-[9px] sm:text-[11px] font-extrabold text-[#7A120A]">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span className="truncate">+{myMPoints} Poin MyM</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: 2-Step Checkout -> Clean Order Confirmed Summary when Packed */}
        <div className="col-span-2 lg:col-span-4 text-[#FAF3E6] mt-2 lg:mt-0">
          {packState === "packed" ? (
            <div className="rounded-3xl bg-[#7A120A]/80 p-5 sm:p-6 shadow-2xl ring-1 ring-white/15 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B6B3A] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#FAF3E6]">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                  <span>{paymentMethod === "cod" ? "COD Terkonfirmasi" : "Pembayaran Lunas"}</span>
                </span>
                <span className="font-display text-xl text-[#FFC72C] tabular-nums">
                  Order #{orderNumber}
                </span>
              </div>

              <div>
                <h2 className="font-display text-3xl sm:text-4xl leading-none">
                  Pesananmu siap!
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[#FAF3E6]/85 leading-relaxed">
                  {deliveryMode === "mcdelivery"
                    ? `Diantar hangat ke ${address || "alamatmu"} atas nama ${name || "Pelanggan"}.`
                    : `Siap diambil di ${selectedOutlet.name} (${selectedOutlet.address}).`}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-black/20 p-3 text-xs">
                <div>
                  <div className="text-[10px] font-bold uppercase text-[#FFC72C]">
                    Metode Bayar
                  </div>
                  <div className="font-extrabold mt-0.5">
                    {selectedPayment.label}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-[#FFC72C]">
                    Estimasi Siap
                  </div>
                  <div className="font-extrabold mt-0.5">~20 Menit</div>
                </div>
              </div>

              <p className="text-[11px] leading-snug text-[#FAF3E6]/70">
                Mode simulasi interaktif — tidak ada biaya yang ditagihkan atau
                pesanan yang dikirim ke dapur restoran.
              </p>

              <button
                type="button"
                onClick={handleNewOrder}
                className="btn-tactile-cream inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-extrabold cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Buat Pesanan Baru</span>
              </button>
            </div>
          ) : packState === "payment" ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setPackState("editing")}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFC72C] hover:underline cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Ubah Data Pengantaran</span>
              </button>

              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#FFC72C]">
                  Langkah 2 dari 2
                </div>
                <h2 className="font-display text-4xl sm:text-5xl leading-[0.94]">
                  Pilih metode
                  <br />
                  pembayaran.
                </h2>
              </div>

              <div className="space-y-2">
                {PAYMENT_METHODS.map((pm) => {
                  const active = pm.id === paymentMethod;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-3 text-left transition cursor-pointer ${
                        active
                          ? "border-[#FFC72C] bg-[#FAF3E6] text-[#2B110D] shadow-lg"
                          : "border-white/15 bg-[#7A120A]/75 text-[#FAF3E6] hover:bg-[#7A120A]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-[#C81912] text-[#FAF3E6]"
                              : "bg-black/20 text-[#FFC72C]"
                          }`}
                        >
                          {pm.id === "qris" && <QrCode className="h-4 w-4" />}
                          {pm.id === "va" && <Building2 className="h-4 w-4" />}
                          {pm.id === "card" && <CreditCard className="h-4 w-4" />}
                          {pm.id === "cod" && <Banknote className="h-4 w-4" />}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold">{pm.label}</div>
                          <div
                            className={`text-[10px] leading-snug ${
                              active ? "text-[#2B110D]/70" : "text-[#FAF3E6]/75"
                            }`}
                          >
                            {pm.desc}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-black uppercase ${
                          active
                            ? "bg-[#FFC72C] text-[#2B110D]"
                            : "bg-black/25 text-[#FAF3E6]/85"
                        }`}
                      >
                        {pm.badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Contextual Payment Detail Box */}
              {paymentMethod === "qris" && (
                <div className="flex items-center gap-3 rounded-2xl bg-[#FAF3E6] p-3 text-[#2B110D] shadow-md">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-[#2B110D] bg-white">
                    <QrCode className="h-11 w-11 text-[#2B110D]" />
                  </div>
                  <div className="text-[11px] leading-snug">
                    <div className="font-extrabold text-[#C81912]">
                      QRIS McDonald&apos;s Indonesia (Simulasi)
                    </div>
                    <p className="mt-0.5 text-[#2B110D]/75">
                      Scan kode QR atau langsung klik konfirmasi di bawah untuk
                      menyelesaikan simulasi pesanan.
                    </p>
                  </div>
                </div>
              )}

              {paymentMethod === "va" && (
                <div className="rounded-2xl bg-[#7A120A]/80 p-3 text-xs">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#FFC72C]">
                    Nomor Virtual Account (Simulasi)
                  </div>
                  <div className="mt-1 font-display text-2xl tracking-wider tabular-nums">
                    8801 {phone.replace(/\D/g, "").slice(0, 12) || "081234567890"}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleConfirmPayment}
                className="btn-tactile-cream inline-flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-extrabold cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>
                  {paymentMethod === "cod"
                    ? `Konfirmasi COD · ${formatRupiah(totalPrice)}`
                    : `Bayar Sekarang · ${formatRupiah(totalPrice)}`}
                </span>
              </button>
            </div>
          ) : (
            <>
              <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#FFC72C]">
                Langkah 1 dari 2
              </div>
              <h2 className="font-display text-5xl sm:text-6xl leading-[0.92]">
                Kirim ke
                <br />
                mana?
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMode("mcdelivery")}
                  className={`rounded-xl py-2.5 text-xs font-extrabold transition cursor-pointer ${
                    deliveryMode === "mcdelivery"
                      ? "bg-[#FAF3E6] text-[#C81912] shadow-md"
                      : "bg-[#7A120A] text-[#FAF3E6]/85 hover:bg-[#610D07]"
                  }`}
                >
                  Antar McDelivery
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMode("pickup")}
                  className={`rounded-xl py-2.5 text-xs font-extrabold transition cursor-pointer ${
                    deliveryMode === "pickup"
                      ? "bg-[#FAF3E6] text-[#C81912] shadow-md"
                      : "bg-[#7A120A] text-[#FAF3E6]/85 hover:bg-[#610D07]"
                  }`}
                >
                  Ambil / Drive-Thru
                </button>
              </div>

              <form onSubmit={handleGoToPayment} className="mt-3 space-y-2.5 sm:space-y-3">
                {/* Side-by-side Nama & WhatsApp on mobile to save vertical space */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-extrabold mb-1">
                      Nama
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama kamu"
                      className="w-full rounded-xl bg-[#FAF3E6] px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-[#2B110D] placeholder:text-[#2B110D]/40 focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-extrabold mb-1">
                      No. WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={20}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08xx-xxxx"
                      className="w-full rounded-xl bg-[#FAF3E6] px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-[#2B110D] placeholder:text-[#2B110D]/40 focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold mb-1">
                    {deliveryMode === "mcdelivery"
                      ? "Alamat Pengantaran"
                      : "Pilih Gerai McDonald's Drive-Thru"}
                  </label>

                  {deliveryMode === "mcdelivery" ? (
                    <input
                      type="text"
                      required
                      maxLength={200}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Jl. Sudirman No. 12, Jakarta"
                      className="w-full rounded-xl bg-[#FAF3E6] px-4 py-3 text-sm font-bold text-[#2B110D] placeholder:text-[#2B110D]/40 focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
                    />
                  ) : (
                    <div className="space-y-2">
                      <select
                        value={selectedOutletId}
                        onChange={(e) => setSelectedOutletId(e.target.value)}
                        className="w-full rounded-xl bg-[#FAF3E6] px-4 py-3 text-sm font-bold text-[#2B110D] focus:outline-none focus:ring-2 focus:ring-[#FFC72C] cursor-pointer"
                      >
                        {outletCities.map((city) => (
                          <optgroup key={city} label={`Kota ${city}`}>
                            {MCD_DRIVE_THRU_OUTLETS.filter(
                              (o) => o.city === city
                            ).map((outlet) => (
                              <option key={outlet.id} value={outlet.id}>
                                {outlet.name}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>

                      <div className="flex items-start gap-2 rounded-xl bg-[#7A120A]/75 px-3 py-2 text-[11px] text-[#FAF3E6]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFC72C]" />
                        <div className="leading-snug">
                          <div className="font-extrabold">
                            {selectedOutlet.address}
                          </div>
                          <div className="text-[#FFC72C] font-bold">
                            {selectedOutlet.hours}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={items.length === 0 || packState !== "editing"}
                  className="btn-tactile-cream mt-2 w-full rounded-2xl py-4 text-sm font-extrabold disabled:opacity-50 cursor-pointer"
                >
                  {packState === "packing"
                    ? "Mengemas Pesananmu..."
                    : `Lanjut ke Pembayaran · ${formatRupiah(totalPrice)}`}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
