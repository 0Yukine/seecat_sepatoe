export const SITE = {
  name: "Seecat .Sepatoe",
  whatsapp: "6285701142981", // ganti dengan nomor asli (085701142981 -> 6285701142981)
  instagram: "seecat.sepatoe",
  address: "Karangrejo",
  hours: "Senin – Sabtu, 09.00 – 20.00 WIB",
};

export const waLink = (msg = "Halo Seecat Sepatoe, saya ingin memesan layanan cuci sepatu.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
