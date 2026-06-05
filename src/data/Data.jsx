import { Shield, XCircle, BarChart2, Phone, MessageCircle, VideoIcon, Mail } from "../components/Icons";

/* ─── PROPERTIES DATA ───────────────────────────────────────────────────── */
export const properties = [
  {
    id: 1, price: "$47,043", name: "Aliva Priva Jardin",
    address: "Jakarta Garden City Street, Cakung, Pulo Gadung, Jakarta Timur",
    beds: 4, baths: 3, area: "220 m²", tag: "For Sale",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=85",
  },
  {
    id: 2, price: "$66,353", name: "Asatti Garden City",
    address: "Pahlawan Street XVII No.215, Cinangka, Sawangan, Depok",
    beds: 5, baths: 4, area: "310 m²", tag: "Premium",
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=85",
  },
  {
    id: 3, price: "$35,853", name: "Citralan Puri Serang",
    address: "Ruko Puri Indah Residence Block A7, Lingkar Street, Serang",
    beds: 3, baths: 2, area: "175 m²", tag: "New",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=85",
  },
  {
    id: 4, price: "$52,780", name: "Greenpark Residence",
    address: "Jl. Greenpark Boulevard No.8, Tangerang Selatan, Banten",
    beds: 4, baths: 3, area: "240 m²", tag: "For Sale",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=85",
  },
  {
    id: 5, price: "$41,200", name: "Vista Hills Estate",
    address: "Jl. Raya Bogor KM.35, Cibinong, Bogor, Jawa Barat",
    beds: 3, baths: 2, area: "190 m²", tag: "Hot Deal",
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=85",
  },
  {
    id: 6, price: "$78,900", name: "Serenity Garden Villas",
    address: "Komplek Serenity Blok C No.12, Sentul, Bogor",
    beds: 6, baths: 5, area: "420 m²", tag: "Luxury",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=85",
  },
];

/* ─── VALUES DATA ───────────────────────────────────────────────────────── */
export const values = [
  {
    id: 1, icon: <Shield />, title: "Best interest rates on the market",
    detail: "Exercitation in fugiat est ut ad ea cupidatat ut in cupidatat occaecat ut occaecat consequat est minim minim esse tempor laborum consequat esse adipisicing eu reprehenderit enim.",
  },
  {
    id: 2, icon: <XCircle />, title: "Prevent unstable prices",
    detail: "We ensure price stability with market-tracked data, giving you confidence in every purchase decision you make with us.",
  },
  {
    id: 3, icon: <BarChart2 />, title: "Best price on the market",
    detail: "Our listings are competitively priced using real-time market analytics so you always get the most value for your investment.",
  },
];

/* ─── CONTACT CARDS DATA ────────────────────────────────────────────────── */
export const contactCards = [
  { icon: <Phone />,         title: "Call",       number: "021 123 145 14", action: "Call now" },
  { icon: <MessageCircle />, title: "Chat",       number: "021 123 145 14", action: "Chat now" },
  { icon: <VideoIcon />,     title: "Video Call", number: "021 123 145 14", action: "Video Call now" },
  { icon: <Mail />,          title: "Message",    number: "021 123 145 14", action: "Message now" },
];