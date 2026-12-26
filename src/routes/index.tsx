import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Tag,
  Clock,
  Smile,
  Droplets,
  CheckCircle2,
  Star,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  PackageCheck,
  Search,
  Wind,
  Footprints,
  Loader2,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { useReveal } from "@/hooks/use-reveal";
import { waLink } from "@/lib/site";
import { supabase } from "@/lib/supabase";
import heroShoes from "@/assets/hero-shoes.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Seecat Sepatoe — Jasa Cuci & Perawatan Sepatu Profesional" },
      {
        name: "description",
        content:
          "Seecat Sepatoe — UMKM jasa cuci sepatu profesional. Bersih, aman, harga terjangkau. Pesan via WhatsApp sekarang.",
      },
      { property: "og:title", content: "Seecat Sepatoe — Jasa Cuci Sepatu Profesional" },
      {
        property: "og:description",
        content: "Tetaplah malas seecat sepatoe karna itoe toegas kami",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Landing,
});

interface Review {
  id?: number;
  nama_pelanggan: string;
  layanan: string;
  rating: number;
  komentar: string;
  created_at?: string;
}

const advantages = [
  {
    icon: Sparkles,
    title: "Pengerjaan Profesional",
    desc: "Ditangani oleh tim berpengalaman dengan teknik yang tepat untuk setiap jenis sepatu.",
  },
  {
    icon: Droplets,
    title: "Produk Berkualitas",
    desc: "Menggunakan cairan pembersih khusus yang aman untuk material sepatu.",
  },
  {
    icon: Tag,
    title: "Harga Terjangkau",
    desc: "Pilihan paket lengkap mulai dari Rp10.000 — pas di kantong.",
  },
  {
    icon: Clock,
    title: "Proses Cepat",
    desc: "Estimasi pengerjaan 1–4 hari sesuai paket yang dipilih.",
  },
  {
    icon: Smile,
    title: "Pelayanan Ramah",
    desc: "Komunikasi mudah, respons cepat, dan pelanggan adalah prioritas kami.",
  },
  {
    icon: ShieldCheck,
    title: "Hasil Bersih Maksimal",
    desc: "Sepatu kembali bersih, segar, dan siap dipakai dengan percaya diri.",
  },
];

const services = [
  {
    name: "Flip / Sandal",
    price: "10.000",
    eta: "1 Hari",
    desc: "Pembersihan sandal dan flip-flop agar kembali bersih dan nyaman digunakan.",
  },
  {
    name: "Fast Clean",
    price: "25.000",
    eta: "1 Hari",
    desc: "Pembersihan cepat untuk sepatu suede, denim, dan sintetis pada upper dan outsole.",
  },
  {
    name: "Deep Clean",
    price: "30.000",
    eta: "2–3 Hari",
    desc: "Pembersihan menyeluruh untuk suede, denim, sintetis, mesh, dan canvas tingkat kotor ringan–sedang.",
    popular: true,
  },
  {
    name: "Deep Clean Premium",
    price: "35.000",
    eta: "2–3 Hari",
    desc: "Perawatan mendalam untuk sepatu dengan tingkat kekotoran yang lebih tinggi.",
  },
  {
    name: "Super Deep Clean",
    price: "40.000",
    eta: "3–4 Hari",
    desc: "Perawatan khusus untuk sepatu canvas warna terang dan sepatu yang sangat kotor.",
  },
  {
    name: "Full Fast Clean",
    price: "35.000",
    eta: "1–2 Hari",
    desc: "Layanan lengkap dengan pembersihan menyeluruh dan waktu pengerjaan lebih cepat.",
  },
];

const process = [
  { icon: PackageCheck, title: "Sepatu Diterima", desc: "Sepatu diterima dan dicatat lengkap." },
  { icon: Search, title: "Pemeriksaan Kondisi", desc: "Memeriksa material dan tingkat kotor." },
  { icon: Droplets, title: "Proses Pembersihan", desc: "Dibersihkan dengan produk khusus." },
  { icon: Wind, title: "Pengeringan & Finishing", desc: "Dikeringkan & dirapikan dengan teliti." },
  { icon: Footprints, title: "Siap Diambil", desc: "Sepatu bersih siap kembali ke kaki Anda." },
];

const stats = [
  { value: "500+", label: "Sepatu Dirawat" },
  { value: "300+", label: "Pelanggan Puas" },
  { value: "2+", label: "Tahun Pengalaman" },
  { value: "98%", label: "Tingkat Kepuasan" },
];

const gallery = [g1, g2, g3, g4, g5, g6];

const initialTestimonials: Review[] = [
  {
    nama_pelanggan: "Rizky Pratama",
    layanan: "Deep Clean",
    rating: 5,
    komentar:
      "Sepatu putih saya yang udah kuning kembali bersih banget! Pelayanannya ramah dan cepat. Recommended!",
  },
  {
    nama_pelanggan: "Sari Anggraini",
    layanan: "Fast Clean",
    rating: 5,
    komentar:
      "Harga terjangkau, hasil maksimal. Sneakers favorit saya kayak baru lagi. Pasti balik lagi.",
  },
  {
    nama_pelanggan: "Andi Setiawan",
    layanan: "Super Deep Clean",
    rating: 5,
    komentar: "Awalnya ragu, tapi setelah lihat hasilnya — wow! Bersih total dan wangi. Top deh!",
  },
];

const faqs = [
  {
    q: "Berapa lama proses pencucian?",
    a: "Tergantung paket yang dipilih, mulai 1 hari (Fast Clean) hingga 3–4 hari (Super Deep Clean).",
  },
  {
    q: "Apakah semua jenis sepatu bisa dicuci?",
    a: "Ya, kami melayani sepatu suede, canvas, mesh, denim, sintetis, kulit sintetis, sandal, dan flip-flop.",
  },
  {
    q: "Bagaimana cara melakukan pemesanan?",
    a: "Cukup klik tombol WhatsApp di website ini, kirim pesan, dan tim kami akan memandu prosesnya.",
  },
  {
    q: "Apakah tersedia layanan antar jemput?",
    a: "Untuk area tertentu kami menyediakan antar jemput. Silakan tanyakan via WhatsApp untuk detailnya.",
  },
];

function Landing() {
  useReveal();
  const [tIndex, setTIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // State Database & AI
  const [reviews, setReviews] = useState<Review[]>(initialTestimonials);
  const [aiSummary, setAiSummary] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);

  // State Form Ulasan
  const [nama, setNama] = useState("");
  const [layanan, setLayanan] = useState(services[2].name);
  const [rating, setRating] = useState(5);
  const [komentar, setKomentar] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState("");

  // Ambil data ulasan dari Supabase saat halaman dibuka
  useEffect(() => {
    const fetchReviews = async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        setReviews([...data, ...initialTestimonials]);
      }
    };
    fetchReviews();
  }, []);

  // Fungsi hitung rata-rata rating per layanan
  const getServiceRating = (serviceName: string) => {
    const filtered = reviews.filter((r) => r.layanan === serviceName);
    if (filtered.length === 0) return null;
    const avg = filtered.reduce((acc, r) => acc + r.rating, 0) / filtered.length;
    return { avg: avg.toFixed(1), count: filtered.length };
  };

  // Fungsi kirim ulasan baru ke Supabase
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !komentar.trim()) return;

    setSubmitting(true);
    setSubmitMsg("");

    const newReview: Review = {
      nama_pelanggan: nama.trim(),
      layanan,
      rating,
      komentar: komentar.trim(),
    };

    const { data, error } = await supabase.from("reviews").insert([newReview]).select();

    if (error) {
      setSubmitMsg("Gagal menyimpan ulasan. Pastikan koneksi Supabase benar.");
    } else {
      const inserted = data?.[0] || newReview;
      setReviews((prev) => [inserted, ...prev]);
      setNama("");
      setKomentar("");
      setRating(5);
      setTIndex(0);
      setSubmitMsg("Terima kasih! Ulasan kamu berhasil disimpan.");
    }
    setSubmitting(false);
  };

  // Fungsi panggil API Gemini AI untuk meringkas ulasan
  const handleGenerateSummary = async () => {
    setLoadingAi(true);
    setAiSummary("");
    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviews: reviews.slice(0, 15) }),
      });
      const data = await res.json();
      setAiSummary(data.summary || "Belum dapat membuat ringkasan saat ini.");
    } catch {
      setAiSummary("Gagal terhubung ke server AI.");
    }
    setLoadingAi(false);
  };

  const visibleTestis = [
    reviews[tIndex % reviews.length],
    reviews[(tIndex + 1) % reviews.length],
    reviews[(tIndex + 2) % reviews.length],
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <WhatsAppFloat />

      {/* HERO */}
      <section
        id="beranda"
        className="relative pt-28 lg:pt-32 pb-20 lg:pb-28 overflow-hidden bg-gradient-hero text-white"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, oklch(0.7 0.2 250 / 0.4), transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.5 0.18 258 / 0.5), transparent 50%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" /> UMKM Cuci Sepatu Profesional
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
              Tetaplah Malas Cuci Sepatoe,{" "}
              <span className="bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
                Karena itu Toegas Seecat Sepatoe
              </span>
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
              Seecat Sepatoe hadir untuk memberikan layanan cuci dan perawatan sepatu yang bersih,
              aman, dan berkualitas agar sepatu Anda selalu tampil maksimal.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90 shadow-elegant"
              >
                <a href={waLink()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" /> Pesan via WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white"
              >
                <a href="#layanan">
                  Lihat Layanan <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-white/70">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> 4.9/5
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 500+ Sepatu
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Aman & Terpercaya
              </div>
            </div>
          </div>

          <div className="relative reveal">
            <div className="absolute -inset-10 bg-gradient-to-tr from-primary-glow/30 to-transparent blur-3xl" />
            <div className="relative rounded-3xl overflow-hidden shadow-elegant border border-white/10">
              <img
                src={heroShoes}
                alt="Sepatu premium"
                width={1280}
                height={1280}
                className="w-full h-auto animate-float"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white text-foreground px-5 py-4 rounded-2xl shadow-elegant flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Hari ini</div>
                <div className="text-sm font-semibold">12 sepatu selesai ✨</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center reveal">
          <div className="text-xs font-semibold tracking-[0.2em] text-primary mb-4">
            TENTANG KAMI
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Tentang <span className="text-gradient">Seecat Sepatoe</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Seecat Sepatoe adalah UMKM yang bergerak di bidang jasa cuci dan perawatan sepatu. Kami
            membantu pelanggan menjaga kebersihan, kenyamanan, dan penampilan sepatu melalui proses
            perawatan yang aman, profesional, dan berkualitas.
          </p>
        </div>

        {/* Advantages */}
        <div className="max-w-7xl mx-auto px-5 lg:px-8 mt-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {advantages.map((a, i) => (
              <div
                key={i}
                className="reveal group p-7 rounded-2xl bg-card border border-border hover:border-primary/30 shadow-card hover:shadow-soft transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <a.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{a.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LAYANAN (dengan Rating dari Database) */}
      <section id="layanan" className="py-20 lg:py-28 bg-gradient-soft">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center reveal mb-14">
            <div className="text-xs font-semibold tracking-[0.2em] text-primary mb-4">
              LAYANAN KAMI
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Paket <span className="text-gradient">Cuci Sepatu</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pilih paket yang paling sesuai dengan kebutuhan dan kondisi sepatu Anda.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const serviceRating = getServiceRating(s.name);
              return (
                <div
                  key={i}
                  className={`reveal relative p-7 rounded-2xl bg-card border-2 transition-all hover:-translate-y-1 ${
                    s.popular
                      ? "border-primary shadow-elegant"
                      : "border-border shadow-card hover:shadow-soft"
                  }`}
                >
                  {s.popular && (
                    <div className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground text-[11px] font-semibold tracking-wide">
                      PALING POPULER
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display font-bold text-xl">{s.name}</h3>
                    {serviceRating && (
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 text-xs font-semibold shrink-0">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{serviceRating.avg}</span>
                        <span className="text-muted-foreground font-normal">
                          ({serviceRating.count})
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-sm text-muted-foreground">Rp</span>
                    <span className="text-4xl font-bold text-gradient">{s.price}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mb-5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Estimasi: {s.eta}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 min-h-[60px]">
                    {s.desc}
                  </p>
                  <Button asChild className="w-full bg-gradient-primary hover:opacity-90">
                    <a
                      href={waLink(`Halo Seecat Sepatoe, saya ingin memesan layanan "${s.name}".`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Pesan Paket Ini
                    </a>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROSES */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center reveal mb-14">
            <div className="text-xs font-semibold tracking-[0.2em] text-primary mb-4">
              ALUR KERJA
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Proses <span className="text-gradient">Pengerjaan</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {process.map((p, i) => (
              <div
                key={i}
                className="reveal relative text-center p-6 rounded-2xl bg-card border border-border shadow-card"
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </div>
                <div className="w-14 h-14 mx-auto rounded-2xl bg-accent flex items-center justify-center mb-4 mt-2">
                  <p.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">{p.title}</h3>
                <p className="text-xs text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATISTIK */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="reveal text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
                {s.value}
              </div>
              <div className="text-sm text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* GALERI */}
      <section id="galeri" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center reveal mb-14">
            <div className="text-xs font-semibold tracking-[0.2em] text-primary mb-4">GALERI</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Hasil <span className="text-gradient">Pengerjaan</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Lihat hasil before & after sepatu pelanggan kami.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gallery.map((src, i) => (
              <div
                key={i}
                className="reveal group relative overflow-hidden rounded-2xl shadow-card aspect-square"
              >
                <img
                  src={src}
                  alt={`Hasil cuci sepatu ${i + 1}`}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                  <span className="text-white text-sm font-medium">Hasil #{i + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONI + RINGKASAN AI + FORM RATING */}
      <section id="testimoni" className="py-20 lg:py-28 bg-gradient-soft">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center reveal mb-10">
            <div className="text-xs font-semibold tracking-[0.2em] text-primary mb-4">
              TESTIMONI
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Apa Kata <span className="text-gradient">Pelanggan</span>
            </h2>
          </div>

          {/* KOTAK RINGKASAN AI */}
          <div className="max-w-3xl mx-auto mb-12 p-6 rounded-2xl bg-card border border-primary/20 shadow-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-2 font-semibold text-primary">
                <Sparkles className="w-5 h-5" />
                <span>Ringkasan AI dari Ulasan Pelanggan</span>
              </div>
              <Button
                size="sm"
                onClick={handleGenerateSummary}
                disabled={loadingAi}
                className="bg-gradient-primary hover:opacity-90"
              >
                {loadingAi ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Meringkas...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" /> Buat Ringkasan AI
                  </>
                )}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {aiSummary
                ? aiSummary
                : 'Klik tombol "Buat Ringkasan AI" agar asisten AI merangkum seluruh ulasan dan rating pelanggan kami secara otomatis.'}
            </p>
          </div>

          {/* DAFTAR TESTIMONI */}
          <div className="relative mb-16">
            <div className="grid md:grid-cols-3 gap-6">
              {visibleTestis.map((t, i) => (
                <div
                  key={`${tIndex}-${i}`}
                  className="p-7 rounded-2xl bg-card border border-border shadow-card animate-fade-in"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, k) => (
                        <Star
                          key={k}
                          className={`w-4 h-4 ${
                            k < t.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-muted-foreground/30"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-accent text-primary">
                      {t.layanan}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed mb-6">"{t.komentar}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                      {t.nama_pelanggan.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t.nama_pelanggan}</div>
                      <div className="text-xs text-muted-foreground">Pelanggan</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-3 mt-8">
              <button
                onClick={() => setTIndex((i) => (i - 1 + reviews.length) % reviews.length)}
                className="w-11 h-11 rounded-full border border-border bg-card hover:bg-secondary flex items-center justify-center transition"
                aria-label="Sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setTIndex((i) => (i + 1) % reviews.length)}
                className="w-11 h-11 rounded-full bg-gradient-primary text-primary-foreground hover:opacity-90 flex items-center justify-center transition"
                aria-label="Berikutnya"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* FORM KIRIM ULASAN & RATING */}
          <div className="max-w-2xl mx-auto p-8 rounded-2xl bg-card border border-border shadow-card">
            <h3 className="text-xl font-bold mb-1 text-center">Beri Rating & Ulasan</h3>
            <p className="text-sm text-muted-foreground text-center mb-6">
              Sudah pernah cuci sepatu di Seecat Sepatoe? Bagikan pengalamanmu di sini!
            </p>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium mb-1.5 block">Nama Kamu</label>
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium mb-1.5 block">Layanan yang Dipakai</label>
                  <select
                    value={layanan}
                    onChange={(e) => setLayanan(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  >
                    {services.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium mb-1.5 block">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium mb-1.5 block">Ulasan / Komentar</label>
                <textarea
                  required
                  rows={3}
                  value={komentar}
                  onChange={(e) => setKomentar(e.target.value)}
                  placeholder="Ceritakan hasil cuci sepatu kamu..."
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-primary hover:opacity-90"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Menyimpan...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" /> Kirim Ulasan
                  </>
                )}
              </Button>

              {submitMsg && (
                <p className="text-center text-sm font-medium text-emerald-600 mt-2">{submitMsg}</p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <div className="text-center reveal mb-12">
            <div className="text-xs font-semibold tracking-[0.2em] text-primary mb-4">FAQ</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Pertanyaan <span className="text-gradient">Sering Diajukan</span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={i}
                  className="reveal rounded-2xl border border-border bg-card shadow-card overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-secondary/50 transition"
                  >
                    <span className="font-semibold">{f.q}</span>
                    <span className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0">
                      {open ? (
                        <Minus className="w-4 h-4 text-primary" />
                      ) : (
                        <Plus className="w-4 h-4 text-primary" />
                      )}
                    </span>
                  </button>
                  {open && (
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed animate-fade-in">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 px-5 lg:px-8">
        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-hero text-white p-10 md:p-16 text-center shadow-elegant reveal">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 20%, oklch(0.7 0.2 250 / 0.4), transparent 50%)",
            }}
          />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Sepatu Kotor? Serahkan pada Ahlinya
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-8">
              Hubungi Seecat Sepatoe sekarang dan dapatkan layanan perawatan sepatu yang bersih,
              aman, dan profesional.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 shadow-elegant"
            >
              <a href={waLink()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" /> Pesan Sekarang via WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
