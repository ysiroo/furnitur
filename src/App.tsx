import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Archive, Armchair, ArrowLeft, ArrowRight, BadgePercent, Bath, BedDouble, Briefcase, Check, ChevronLeft, ChevronRight,
  Database, FolderOpen, Frame, Gamepad2, Heart, Home, Lamp, LayoutGrid, Minus, Plus, Search, ShieldCheck,
  ShoppingBag, SlidersHorizontal, Sofa, Sparkles, Star, Sun, Table2, Tag, Trash2, Truck, User, UtensilsCrossed, X,
} from "lucide-react";

import sofaImg from "container:///mnt/data/src/assets/ad09e027230e3b1a-image_51ecda5f780f.webp?width=720";
import loungeImg from "container:///mnt/data/src/assets/9389dda74ad4a9e7-image_2277029f4e08.webp?width=720";
import roomImg from "container:///mnt/data/src/assets/affedbff3da3ecd9-image_829d81984bd3.webp?width=900";
import rattanImg from "container:///mnt/data/src/assets/3f0f787fd8d4e586-image_58fafef612e6.webp?width=720";
import beanImg from "container:///mnt/data/src/assets/06e6143b6b2d7d42-image_f39b7dbc383d.webp?width=720";
import tableImg from "container:///mnt/data/src/assets/244fdb3e8cd5db93-image_49fa9600eb38.webp?width=720";
import shelfImg from "container:///mnt/data/src/assets/29b2279585702246-image_4e0cb4a24df4.webp?width=720";
import lampImg from "container:///mnt/data/src/assets/ee02f4c89e63704f-image_e28c274ed6ba.webp?width=720";
/* Aset baru: hero lebar 16:9 (kursi utuh, tidak terpotong) + 7 foto katalog */
import heroCutout from "container:///mnt/data/src/assets/f718b4ecd9476f8e-hero_armchair_cutout.png?width=900";
import bedImg from "container:///mnt/data/src/assets/c877669b23956cd5-image_a8f662a5f102.webp?width=720";
import diningImg from "container:///mnt/data/src/assets/f2c7dafa11071ebf-image_dcc37141f9bd.webp?width=720";
import wardrobeImg from "container:///mnt/data/src/assets/e20683e13793a99b-image_4ea90cf8edaa.webp?width=720";
import deskImg from "container:///mnt/data/src/assets/6299c80dadb2d6f1-image_4d3443ed5c61.webp?width=720";
import reclinerImg from "container:///mnt/data/src/assets/4ec2b9b828863f9b-image_62c71eda23f3.webp?width=720";
import marbleImg from "container:///mnt/data/src/assets/b7127e43844cb021-image_372402882be3.webp?width=720";
import shoeImg from "container:///mnt/data/src/assets/0a02702e0dad8288-image_7763c3c410df.webp?width=720";
/* Aset Shop The Look: dekorasi yang tampil di foto ruangan + set gamer + 2 ruangan baru */
import paintingImg from "container:///mnt/data/src/assets/391b73a733d5a8d9-image_3e2275bab6ea.webp?width=720";
import rattanTableImg from "container:///mnt/data/src/assets/320e9caf001d4a0d-image_c371ca07d6f3.webp?width=720";
import vaseImg from "container:///mnt/data/src/assets/86ba0a330d19f2d1-image_006513f5d1a7.webp?width=720";
import pendantImg from "container:///mnt/data/src/assets/8442e04e710b3b54-image_72d8d45b7700.webp?width=720";
import officeRoomImg from "container:///mnt/data/src/assets/ccc060e839c0415e-image_d5c822223bcf.webp?width=900";
import gamingRoomImg from "container:///mnt/data/src/assets/d58fbe0dc6fa851c-image_5a098c06e1d7.webp?width=900";
import gamingDeskImg from "container:///mnt/data/src/assets/9295db02a16ab6e5-image_fce694a5b9ff.webp?width=720";
import gamingChairImg from "container:///mnt/data/src/assets/a2b050481a2a6f2c-image_8c436eb3471b.webp?width=720";
/* Aset baru: ruangan + produk kamar mandi, dapur, teras */
import bathroomRoomImg from "container:///mnt/data/src/assets/d35ba2409285957e-image_e093aec045e1.webp?width=900";
import kitchenRoomImg from "container:///mnt/data/src/assets/fb6cadab8a948272-image_eff44d0e2356.webp?width=900";
import terraceRoomImg from "container:///mnt/data/src/assets/1379b5405d25a16b-image_5f0f2edbd638.webp?width=900";
import vanityImg from "container:///mnt/data/src/assets/dcb16048e6e6a6df-image_d546671da835.webp?width=720";
import kitchenCabinetImg from "container:///mnt/data/src/assets/25870db67a9a8c38-image_0f1d4c02a7f2.webp?width=720";
import terraceSetImg from "container:///mnt/data/src/assets/32259c345e11fb64-image_3c5eb191f489.webp?width=720";
import monsteraImg from "container:///mnt/data/src/assets/46d4128de3e724e9-image_fd6bd516e97e.webp?width=720";
/* Aset katalog tambahan */
import tvStandImg from "container:///mnt/data/src/assets/3cca44de9df97389-image_038caee85728.webp?width=720";
import diningChairImg from "container:///mnt/data/src/assets/275dc71c6c7b06a6-image_ecbc3ffd9b60.webp?width=720";
import floorLampImg from "container:///mnt/data/src/assets/ab1760a5256af696-image_b1ae36908b98.webp?width=720";
import rugImg from "container:///mnt/data/src/assets/bb5cab86f984f545-image_3dbebf14224b.webp?width=720";
import nightstandImg from "container:///mnt/data/src/assets/c3d10fa0f6037870-image_c5f45de8f29d.webp?width=720";
import barStoolImg from "container:///mnt/data/src/assets/dbc18aab2d3d24d6-image_af485ed65112.webp?width=720";
import mirrorImg from "container:///mnt/data/src/assets/66fe8a1f8f40d9da-image_81748f97a8a3.webp?width=720";
import foldingRackImg from "container:///mnt/data/src/assets/c66a871ffe04a137-image_ded1ad5b51c9.webp?width=720";

/* ============================================================
   DATA LAYER — bentuknya meniru respons Google Apps Script (GAS)
   Sekarang: mock lokal berbentuk { ok, source, data }
   Nanti   : ganti isi fetchCatalog() dengan fetch(GAS_URL + '?action=products')
             lalu saat pindah Supabase, ganti lagi dengan supabase.from('products')
   UI tidak perlu berubah karena tipe Product tetap sama.
   ============================================================ */
type Product = {
  id: string;            // kolom: id
  name: string;          // kolom: nama
  brand: string;         // kolom: brand
  category: string;      // kolom: kategori
  room: string;          // kolom: ruangan
  price: number;         // kolom: harga
  compareAt?: number;    // kolom: harga_coret
  image: string;         // kolom: foto_url  (file di Google Drive)
  badge?: string;        // kolom: badge
  material: string;      // kolom: material
  size: string;          // kolom: ukuran
  colors: string[];      // kolom: warna (dipisah koma di Sheet)
  desc: string;          // kolom: deskripsi
  stock: number;         // kolom: stok
  rating: number;        // kolom: rating
  sold: number;          // kolom: terjual
};

const CATALOG: Product[] = [
  { id:"PRD-001", name:"Sofa Fabric 2 Seater", brand:"Amberville", category:"Sofa", room:"Ruang Tamu",
    price:1588900, compareAt:3848900, image:sofaImg, badge:"Terlaris", material:"Fabric premium, rangka kayu solid",
    size:"160 × 82 × 78 cm", colors:["#93a487","#b8a894","#e8b04b","#8fb6bd"], stock:14, rating:4.9, sold:2314,
    desc:"Sofa dua dudukan berwarna sage dengan bantalan empuk dan kaki kayu. Ukurannya pas untuk apartemen dan ruang tamu kecil, tapi tetap terasa lega untuk bersantai berdua." },
  { id:"PRD-002", name:"Solid Wood Lounge Chair", brand:"Amberville", category:"Kursi", room:"Ruang Tamu",
    price:1249000, compareAt:1899000, image:loungeImg, badge:"Ikonik", material:"Kayu solid, jok fabric",
    size:"68 × 72 × 80 cm", colors:["#7d8f6d","#a08b76","#e8b04b","#8fb6bd"], stock:9, rating:4.8, sold:1187,
    desc:"Terinspirasi dari gaya kolonial klasik, lounge chair ini punya lengkungan khas dan proporsi yang seimbang. Kaki kayu miringnya memberi kesan ringan di sudut baca." },
  { id:"PRD-003", name:"Armchair Rotan Alami", brand:"Rattan Co.", category:"Kursi", room:"Teras & Santai",
    price:899000, compareAt:1499000, image:rattanImg, badge:"Promo 70%", material:"Rotan alami, bantalan linen",
    size:"72 × 78 × 84 cm", colors:["#c8a06a","#93a487","#e5ddcb"], stock:21, rating:4.9, sold:3042,
    desc:"Anyaman rotan buatan tangan dengan bantalan linen yang bisa dilepas. Adem, ringan dipindah, dan langsung menghangatkan sudut ruangan mana pun." },
  { id:"PRD-004", name:"Bean Bag Santai", brand:"Ruang.", category:"Kursi", room:"Kamar & Santai",
    price:599000, image:beanImg, material:"Canvas water-repellent, isi EPS",
    size:"90 × 90 × 70 cm", colors:["#e5ddcb","#93a487","#d9a05b"], stock:32, rating:4.7, sold:986,
    desc:"Bean bag besar yang mengikuti bentuk tubuh. Favorit untuk movie night, sudut baca, dan kamar anak — tinggal seret ke mana pun dibutuhkan." },
  { id:"PRD-005", name:"Coffee Table Storage Oak", brand:"Ruang.", category:"Meja", room:"Ruang Tamu",
    price:799000, compareAt:1199000, image:tableImg, badge:"Terlaris", material:"Kayu oak finishing natural",
    size:"100 × 55 × 42 cm", colors:["#c8a06a","#8a6a4a","#ece7d8"], stock:17, rating:4.8, sold:1753,
    desc:"Meja kopi dengan ruang simpan tersembunyi untuk remote, majalah, dan selimut tipis. Permukaan oak-nya tahan noda gelas dengan finishing matte." },
  { id:"PRD-006", name:"Rak Serbaguna Ryan 2×3", brand:"Ryan Living", category:"Penyimpanan", room:"Ruang Kerja",
    price:649000, compareAt:999000, image:shelfImg, badge:"Terlaris", material:"Particle board, kaki kayu",
    size:"80 × 30 × 90 cm", colors:["#c8a06a","#ece7d8","#5f7052"], stock:26, rating:4.7, sold:2210,
    desc:"Rak enam kotak untuk buku, box storage, dan dekorasi. Bisa dipakai tegak sebagai pembatas ruangan atau rebah sebagai credenza rendah." },
  { id:"PRD-007", name:"Lampu Meja Keramik", brand:"Amberville", category:"Lampu", room:"Kamar Tidur",
    price:349000, compareAt:549000, image:lampImg, material:"Keramik glasir, kap linen",
    size:"Ø28 × 45 cm", colors:["#ece7d8","#93a487","#d9a05b"], stock:40, rating:4.8, sold:1430,
    desc:"Lampu meja keramik dengan cahaya hangat 2700K. Cukup terang untuk membaca, cukup lembut untuk suasana sebelum tidur." },
  { id:"PRD-008", name:"Dipan Storage 3 Laci", brand:"Ruang.", category:"Kamar", room:"Kamar Tidur",
    price:2899000, compareAt:4299000, image:bedImg, badge:"Baru", material:"Kayu oak, headboard fabric krem",
    size:"160 × 200 × 95 cm", colors:["#c8a06a","#ece7d8","#9aa0a3"], stock:7, rating:4.9, sold:412,
    desc:"Dipan queen dengan tiga laci besar di sisi ranjang untuk sprei, selimut, dan baju musiman. Headboard berlapis fabric empuk untuk sandaran membaca sebelum tidur." },
  { id:"PRD-009", name:"Set Meja Makan Oak 6 Kursi", brand:"Amberville", category:"Meja", room:"Ruang Makan",
    price:5499000, compareAt:7999000, image:diningImg, badge:"Terlaris", material:"Kayu oak solid, jok linen",
    size:"180 × 90 × 75 cm", colors:["#c8a06a","#8a6a4a","#ece7d8"], stock:5, rating:5.0, sold:268,
    desc:"Satu set meja makan enam kursi dari oak solid dengan jok linen krem. Permukaannya cukup luas untuk jamuan keluarga, dan kursinya ringan digeser saat bersih-bersih." },
  { id:"PRD-010", name:"Lemari Sliding 2 Pintu Cermin", brand:"Ryan Living", category:"Penyimpanan", room:"Kamar Tidur",
    price:3299000, compareAt:4799000, image:wardrobeImg, material:"Panel oak, pintu cermin & krem",
    size:"160 × 60 × 210 cm", colors:["#c8a06a","#ece7d8","#9aa0a3"], stock:11, rating:4.8, sold:534,
    desc:"Lemari pakaian pintu geser — hemat ruang buka di kamar sempit. Satu pintu cermin penuh untuk berkaca, di dalamnya ada gantungan, rak lipat, dan laci." },
  { id:"PRD-011", name:"Set Meja Kerja & Kursi", brand:"Ruang.", category:"Meja", room:"Ruang Kerja",
    price:1899000, compareAt:2699000, image:deskImg, badge:"Baru", material:"Top oak, kaki panel putih, kursi fabric",
    size:"120 × 60 × 75 cm", colors:["#ece7d8","#93a487","#9aa0a3"], stock:18, rating:4.8, sold:721,
    desc:"Paket WFH siap pakai: meja kerja 120 cm dengan laci, plus kursi putar beroda berlapis fabric krem. Cukup luas untuk laptop, notebook, dan secangkir kopi." },
  { id:"PRD-012", name:"Recliner Kulit 1 Seater", brand:"Amberville", category:"Kursi", room:"Ruang Tamu",
    price:3999000, compareAt:5999000, image:reclinerImg, badge:"Premium", material:"Kulit sintetis premium, kaki kayu",
    size:"78 × 88 × 102 cm", colors:["#8a5a3b","#5f7052","#3a3a3a"], stock:4, rating:4.9, sold:189,
    desc:"Recliner satu dudukan berlapis kulit cokelat dengan sandaran kaki yang bisa dibuka. Kursi favorit untuk membaca lama dan tidur siang singkat." },
  { id:"PRD-013", name:"Side Table Marmer Bulat", brand:"Amberville", category:"Meja", room:"Ruang Tamu",
    price:749000, compareAt:1099000, image:marbleImg, material:"Top marmer putih, kaki metal gold",
    size:"Ø45 × 55 cm", colors:["#ece7d8","#d9a05b","#3a3a3a"], stock:23, rating:4.7, sold:658,
    desc:"Meja samping bulat dengan permukaan marmer asli dan kaki metal warna gold. Pas di samping sofa untuk lampu, buku, atau tanaman kecil." },
  { id:"PRD-014", name:"Kabinet Sepatu 3 Pintu", brand:"Ryan Living", category:"Penyimpanan", room:"Foyer",
    price:999000, compareAt:1499000, image:shoeImg, material:"Panel oak, pintu abu matte",
    size:"120 × 35 × 60 cm", colors:["#9aa0a3","#c8a06a","#ece7d8"], stock:15, rating:4.8, sold:843,
    desc:"Kabinet rendah tiga pintu untuk sepatu dan tas di area masuk. Permukaan atasnya bisa jadi credenza untuk kunci, vas, dan dekorasi foyer." },
  { id:"PRD-015", name:"Lukisan Dinding Botanical", brand:"Amberville", category:"Dekor", room:"Ruang Tamu",
    price:249000, compareAt:399000, image:paintingImg, badge:"Baru", material:"Print canvas, frame kayu oak",
    size:"50 × 70 cm", colors:["#93a487","#c8a06a","#ece7d8"], stock:35, rating:4.8, sold:612,
    desc:"Lukisan daun botanical nuansa sage dan krem dalam frame kayu oak tipis. Yang kamu lihat menggantung di foto Shop The Look — tinggal pasang di atas sofa atau meja kerja." },
  { id:"PRD-016", name:"Meja Samping Rotan Bambu", brand:"Rattan Co.", category:"Meja", room:"Ruang Tamu",
    price:449000, compareAt:699000, image:rattanTableImg, badge:"Baru", material:"Rotan & bambu alami, top anyaman",
    size:"Ø45 × 50 cm", colors:["#c8a06a","#8a6a4a","#e5ddcb"], stock:19, rating:4.9, sold:428,
    desc:"Meja samping rotan-bambu seperti meja kopi kecil di foto ruangan. Ringan dipindah, pas untuk vas, buku, dan secangkir teh di samping sofa." },
  { id:"PRD-017", name:"Vas Keramik Bunga Kering", brand:"Ruang.", category:"Dekor", room:"Ruang Tamu",
    price:189000, compareAt:299000, image:vaseImg, material:"Keramik matte, bunga kering pampas",
    size:"Ø16 × 32 cm", colors:["#ece7d8","#93a487","#d9a05b"], stock:48, rating:4.7, sold:1054,
    desc:"Vas keramik krem berisi rangkaian bunga kering — aksen yang muncul di meja tamu, meja kerja, sampai sudut gamer. Tanpa perlu disiram, selalu terlihat segar." },
  { id:"PRD-018", name:"Lampu Gantung Kap Krem", brand:"Amberville", category:"Lampu", room:"Ruang Kerja",
    price:399000, compareAt:599000, image:pendantImg, badge:"Baru", material:"Kap metal krem, kabel kain 1,5 m",
    size:"Ø30 × 24 cm", colors:["#ece7d8","#93a487","#3a3a3a"], stock:27, rating:4.8, sold:386,
    desc:"Lampu gantung berkap krem seperti yang menggantung di atas meja kerja pada foto ruangan. Cahayanya terarah ke bawah, enak untuk fokus tanpa silau." },
  { id:"PRD-019", name:"Meja Gaming Kayu 140", brand:"Ruang.", category:"Gamer", room:"Ruang Gamer",
    price:1799000, compareAt:2499000, image:gamingDeskImg, badge:"Baru", material:"Top kayu, rangka metal hitam, laci CPU",
    size:"140 × 70 × 75 cm", colors:["#c8a06a","#3a3a3a","#ece7d8"], stock:12, rating:4.9, sold:297,
    desc:"Meja gaming 140 cm dengan rak monitor, laci penyimpanan, dan gantungan headset di sisi kanan. Setup rapi seperti di foto Ruang Gamer, kabel tersembunyi di tray bawah meja." },
  { id:"PRD-020", name:"Kursi Gaming Sage", brand:"Ruang.", category:"Gamer", room:"Ruang Gamer",
    price:1499000, compareAt:2199000, image:gamingChairImg, badge:"Baru", material:"Fabric sage, sandaran ergonomis, roda senyap",
    size:"68 × 70 × 118 cm", colors:["#93a487","#3a3a3a","#ece7d8"], stock:16, rating:4.8, sold:341,
    desc:"Kursi gaming warna sage yang menyatu dengan tema ruangan, bukan hitam-merah yang mencolok. Bantalan punggung dan lehernya empuk untuk sesi main atau kerja panjang." },
  { id:"PRD-021", name:"Set Vanity & Cermin Kamar Mandi", brand:"Ruang.", category:"Kamar Mandi", room:"Kamar Mandi",
    price:2199000, compareAt:3199000, image:vanityImg, badge:"Baru", material:"Kabinet oak, top keramik putih, cermin lengkung",
    size:"100 × 50 × 190 cm", colors:["#c8a06a","#ece7d8","#93a487"], stock:8, rating:4.9, sold:214,
    desc:"Set wastafel seperti di foto Kamar Mandi: kabinet oak dua pintu, top keramik putih, dan cermin lengkung besar. Ruang simpan di bawahnya cukup untuk handuk dan perlengkapan mandi." },
  { id:"PRD-022", name:"Kabinet Dapur Sage", brand:"Amberville", category:"Dapur", room:"Dapur",
    price:4999000, compareAt:6999000, image:kitchenCabinetImg, badge:"Baru", material:"Panel sage matte, top kayu, handle kuningan",
    size:"240 × 60 × 220 cm", colors:["#93a487","#ece7d8","#5f7052"], stock:6, rating:4.9, sold:167,
    desc:"Set kabinet dapur warna sage seperti di foto Dapur — kabinet bawah berlaci, kabinet atas, dan rak terbuka kayu untuk toples dan piring. Handle kuningannya memberi aksen hangat." },
  { id:"PRD-023", name:"Set Kursi Teras Rotan", brand:"Rattan Co.", category:"Teras", room:"Teras",
    price:1599000, compareAt:2299000, image:terraceSetImg, badge:"Baru", material:"Rotan alami, bantalan linen krem",
    size:"2 kursi 70 × 72 × 82 cm", colors:["#c8a06a","#e5ddcb","#93a487"], stock:13, rating:4.8, sold:389,
    desc:"Sepasang kursi rotan seperti yang menghadap sunset di foto Teras. Bantalannya tebal dan sarungnya bisa dicuci, rangkanya ringan digeser mengikuti arah matahari sore." },
  { id:"PRD-024", name:"Monstera Pot Keramik", brand:"Ruang.", category:"Dekor", room:"Teras & Dalam Ruang",
    price:299000, compareAt:449000, image:monsteraImg, badge:"Baru", material:"Tanaman monstera, pot keramik krem",
    size:"Ø28 × 75 cm", colors:["#5f7052","#ece7d8","#c8a06a"], stock:30, rating:4.7, sold:742,
    desc:"Monstera rimbun dalam pot keramik — tanaman yang muncul di sudut kamar mandi, dapur, sampai teras pada foto Shop The Look. Cukup siram seminggu sekali di cahaya tidak langsung." },
  { id:"PRD-025", name:"TV Stand Oak 160", brand:"Ryan Living", category:"Penyimpanan", room:"Ruang Tamu",
    price:1299000, compareAt:1899000, image:tvStandImg, badge:"Baru", material:"Kayu oak, pintu geser rotan",
    size:"160 × 40 × 45 cm", colors:["#c8a06a","#ece7d8","#5f7052"], stock:10, rating:4.8, sold:356,
    desc:"Meja TV rendah dari oak dengan ruang simpan tertutup untuk konsol, router, dan kabel yang biasanya berantakan. Tingginya pas untuk TV 55–65 inci." },
  { id:"PRD-026", name:"Kursi Makan Beige", brand:"Amberville", category:"Kursi", room:"Ruang Makan",
    price:549000, compareAt:799000, image:diningChairImg, badge:"Baru", material:"Jok fabric beige, kaki kayu solid",
    size:"48 × 52 × 82 cm", colors:["#e5ddcb","#93a487","#8a6a4a"], stock:28, rating:4.7, sold:512,
    desc:"Kursi makan berlapis fabric beige dengan sandaran melengkung mengikuti punggung. Ringan diangkat, empuk untuk makan lama bareng keluarga." },
  { id:"PRD-027", name:"Lampu Lantai Rotan", brand:"Rattan Co.", category:"Dekor", room:"Ruang Tamu",
    price:699000, compareAt:999000, image:floorLampImg, badge:"Baru", material:"Anyaman rotan alami, kaki kayu",
    size:"Ø36 × 150 cm", colors:["#c8a06a","#e5ddcb","#8a6a4a"], stock:14, rating:4.9, sold:287,
    desc:"Lampu lantai berkap anyaman rotan yang menyebarkan cahaya hangat berpola di dinding. Cantik di samping sofa atau sudut baca, tanpa silau." },
  { id:"PRD-028", name:"Karpet Krem Sage", brand:"Ruang.", category:"Dekor", room:"Ruang Tamu",
    price:799000, compareAt:1199000, image:rugImg, material:"Serat sintetis lembut, anti-slip",
    size:"160 × 230 cm", colors:["#ece7d8","#93a487","#c8a06a"], stock:20, rating:4.8, sold:634,
    desc:"Karpet krem dengan aksen sage yang mengikat sofa, meja, dan lantai jadi satu kesatuan. Bulunya pendek jadi mudah divakum dan tidak menyimpan debu." },
  { id:"PRD-029", name:"Nakas Samping Ranjang", brand:"Ruang.", category:"Kamar", room:"Kamar Tidur",
    price:499000, compareAt:749000, image:nightstandImg, badge:"Baru", material:"Kayu oak, satu laci & rak terbuka",
    size:"45 × 38 × 55 cm", colors:["#c8a06a","#ece7d8","#93a487"], stock:24, rating:4.8, sold:445,
    desc:"Nakas ramping untuk lampu tidur, buku, dan gelas air, dengan laci untuk barang kecil yang tidak mau terlihat. Pas berpasangan di dua sisi dipan." },
  { id:"PRD-030", name:"Bar Stool Rotan", brand:"Rattan Co.", category:"Dapur", room:"Dapur",
    price:449000, compareAt:649000, image:barStoolImg, material:"Dudukan anyaman rotan, kaki kayu",
    size:"42 × 42 × 75 cm", colors:["#c8a06a","#8a6a4a","#e5ddcb"], stock:22, rating:4.7, sold:398,
    desc:"Kursi bar tinggi untuk kitchen island dan meja pantry. Dudukan anyamannya adem, ada pijakan kaki, dan tingginya pas untuk counter standar." },
  { id:"PRD-031", name:"Cermin Dinding Bulat", brand:"Amberville", category:"Dekor", room:"Foyer",
    price:379000, compareAt:549000, image:mirrorImg, badge:"Baru", material:"Cermin 5 mm, frame kayu oak",
    size:"Ø60 cm", colors:["#c8a06a","#ece7d8","#3a3a3a"], stock:31, rating:4.8, sold:721,
    desc:"Cermin bulat berbingkai oak untuk foyer, di atas kabinet sepatu, atau dinding kamar mandi. Membuat ruangan sempit terasa dua kali lebih lega." },
  { id:"PRD-032", name:"Rak Lipat 4 Tingkat", brand:"Ryan Living", category:"Penyimpanan", room:"Dapur & Laundry",
    price:399000, compareAt:599000, image:foldingRackImg, material:"Rangka metal, ambalan kayu",
    size:"60 × 35 × 120 cm", colors:["#ece7d8","#c8a06a","#5f7052"], stock:36, rating:4.7, sold:913,
    desc:"Rak empat tingkat yang bisa dilipat rata saat tidak dipakai — untuk tanaman, bumbu dapur, sampai perlengkapan laundry. Tanpa perlu dirakit, tinggal buka." },
];

const CATEGORIES = [
  { name:"Semua", icon:LayoutGrid },
  { name:"Sofa", icon:Sofa },
  { name:"Kursi", icon:Armchair },
  { name:"Meja", icon:Table2 },
  { name:"Kamar", icon:BedDouble },
  { name:"Penyimpanan", icon:Archive },
  { name:"Lampu", icon:Lamp },
  { name:"Dekor", icon:Frame },
  { name:"Dapur", icon:UtensilsCrossed },
  { name:"Kamar Mandi", icon:Bath },
  { name:"Teras", icon:Sun },
  { name:"Gamer", icon:Gamepad2 },
];

/* Shop The Look — tiap label kaca di foto menunjuk produk katalog (id), posisinya % dari foto */
type LookItem = { id:string; label:string; x:string; y:string };
type Look = { id:string; title:string; icon:typeof Home; image:string; alt:string; items:LookItem[] };
const LOOKS: Look[] = [
  { id:"tamu", title:"Ruang Tamu", icon:Home, image:roomImg,
    alt:"Ruang tamu sage green dengan sofa, lukisan botanical, vas, dan meja rotan",
    items:[
      { id:"PRD-015", label:"Lukisan Botanical", x:"57%", y:"14%" },
      { id:"PRD-001", label:"Sofa Fabric", x:"40%", y:"41%" },
      { id:"PRD-007", label:"Lampu Keramik", x:"63%", y:"47%" },
      { id:"PRD-017", label:"Vas Keramik", x:"4%", y:"53%" },
      { id:"PRD-016", label:"Meja Rotan", x:"16%", y:"67%" },
    ] },
  { id:"kerja", title:"Ruang Kerja", icon:Briefcase, image:officeRoomImg,
    alt:"Ruang kerja sage green dengan meja kayu, lampu gantung krem, lukisan, dan rak",
    items:[
      { id:"PRD-018", label:"Lampu Gantung", x:"20%", y:"19%" },
      { id:"PRD-015", label:"Lukisan Botanical", x:"52%", y:"29%" },
      { id:"PRD-017", label:"Vas Keramik", x:"14%", y:"43%" },
      { id:"PRD-011", label:"Set Meja Kerja", x:"54%", y:"52%" },
      { id:"PRD-006", label:"Rak Ryan", x:"60%", y:"66%" },
    ] },
  { id:"gamer", title:"Ruang Gamer", icon:Gamepad2, image:gamingRoomImg,
    alt:"Ruang gamer sage green dengan meja gaming kayu, kursi gaming sage, dan bean bag",
    items:[
      { id:"PRD-015", label:"Lukisan Botanical", x:"30%", y:"23%" },
      { id:"PRD-017", label:"Vas Keramik", x:"3%", y:"50%" },
      { id:"PRD-019", label:"Meja Gaming", x:"58%", y:"50%" },
      { id:"PRD-020", label:"Kursi Gaming", x:"28%", y:"61%" },
      { id:"PRD-004", label:"Bean Bag", x:"4%", y:"68%" },
    ] },
  { id:"mandi", title:"Kamar Mandi", icon:Bath, image:bathroomRoomImg,
    alt:"Kamar mandi sage green dengan vanity oak, cermin lengkung, vas, dan monstera",
    items:[
      { id:"PRD-021", label:"Vanity & Cermin", x:"34%", y:"10%" },
      { id:"PRD-017", label:"Vas Keramik", x:"3%", y:"38%" },
      { id:"PRD-024", label:"Monstera", x:"58%", y:"60%" },
    ] },
  { id:"dapur", title:"Dapur", icon:UtensilsCrossed, image:kitchenRoomImg,
    alt:"Dapur sage green dengan kabinet sage, lampu gantung, vas bunga, dan monstera",
    items:[
      { id:"PRD-018", label:"Lampu Gantung", x:"18%", y:"10%" },
      { id:"PRD-022", label:"Kabinet Dapur", x:"52%", y:"47%" },
      { id:"PRD-017", label:"Vas Keramik", x:"4%", y:"56%" },
      { id:"PRD-024", label:"Monstera", x:"66%", y:"59%" },
    ] },
  { id:"teras", title:"Teras", icon:Sun, image:terraceRoomImg,
    alt:"Teras sunset dengan set kursi rotan, bean bag, vas, monstera, dan lampu gantung",
    items:[
      { id:"PRD-018", label:"Lampu Gantung", x:"40%", y:"7%" },
      { id:"PRD-023", label:"Set Kursi Teras", x:"50%", y:"46%" },
      { id:"PRD-024", label:"Monstera", x:"2%", y:"50%" },
      { id:"PRD-017", label:"Vas Keramik", x:"27%", y:"57%" },
      { id:"PRD-004", label:"Bean Bag", x:"56%", y:"65%" },
    ] },
];

const rp = (n:number) => "Rp" + n.toLocaleString("id-ID");
const rpShort = (n:number) => n >= 1000000
  ? "Rp" + (n/1000000).toLocaleString("id-ID",{maximumFractionDigits:1}) + " jt"
  : "Rp" + Math.round(n/1000) + " rb";
const byId = (id:string) => CATALOG.find(p=>p.id===id)!;
const discountOf = (p:Product) => p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
type View = "home" | "look" | "cart" | "profile" | "data";
type CartItem = { id:string; color:string; qty:number };
const PAGE = 6;

/* Baris pill yang benar-benar bisa digeser: sentuhan (mobile), seret mouse,
   wheel vertikal, plus tombol panah kiri/kanan. Kalau semua item sudah muat
   (mis. desktop), panah & pudar otomatis hilang. */
function DragScrollRow({label,outerClassName,innerClassName,children}:{
  label:string; outerClassName?:string; innerClassName?:string; children:ReactNode;
}){
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{x:number;sl:number}|null>(null);
  const [edges,setEdges] = useState({l:false,r:false});
  const update = ()=>{
    const el = ref.current; if(!el) return;
    setEdges({ l: el.scrollLeft > 4, r: el.scrollLeft < el.scrollWidth - el.clientWidth - 4 });
  };
  useEffect(()=>{ update(); window.addEventListener("resize",update); return ()=>window.removeEventListener("resize",update); });
  useEffect(()=>{
    const el = ref.current; if(!el) return;
    const onWheel = (e:WheelEvent)=>{
      if(el.scrollWidth <= el.clientWidth) return;
      e.preventDefault();
      el.scrollLeft += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      update();
    };
    el.addEventListener("wheel", onWheel, {passive:false});
    return ()=>el.removeEventListener("wheel", onWheel);
  },[]);
  const step = ()=> (ref.current?.clientWidth ?? 320) * 0.75;
  const arrow = "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-[var(--surface)] text-[var(--sage-deep)] shadow-lg ring-1 ring-[var(--line)] transition hover:bg-[var(--sage-soft)]";
  return (
    <div className={`relative -mx-4 min-w-0 max-w-[calc(100%+2rem)] sm:mx-0 sm:max-w-full ${outerClassName??""}`}>
      <div ref={ref} role="tablist" aria-label={label} onScroll={update}
        onPointerDown={e=>{ if(e.pointerType==="mouse"){ drag.current={x:e.clientX,sl:ref.current?.scrollLeft??0}; } }}
        onPointerMove={e=>{ if(drag.current && ref.current){ ref.current.scrollLeft = drag.current.sl - (e.clientX - drag.current.x); } }}
        onPointerUp={()=>{ drag.current=null; }} onPointerLeave={()=>{ drag.current=null; }}
        className={`no-scrollbar flex max-w-full cursor-grab select-none flex-nowrap snap-x snap-mandatory gap-2.5 overflow-x-auto overscroll-x-contain scroll-smooth px-4 pb-2 pt-1 [-webkit-overflow-scrolling:touch] [touch-action:pan-x_pan-y] active:cursor-grabbing sm:px-0 ${innerClassName??""}`}>
        {children}
      </div>
      {edges.l && (
        <button aria-label="Geser ke kiri" onClick={()=>ref.current?.scrollBy({left:-step(),behavior:"smooth"})}
          className={`${arrow} left-1 sm:left-2`}><ChevronLeft size={18}/></button>
      )}
      {edges.r && (
        <button aria-label="Geser ke kanan" onClick={()=>ref.current?.scrollBy({left:step(),behavior:"smooth"})}
          className={`${arrow} right-1 sm:right-2`}><ChevronRight size={18}/></button>
      )}
      {edges.r && <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--bg)] to-transparent"/>}
    </div>
  );
}

export default function App(){
  const [view,setView] = useState<View>("home");
  const [detail,setDetail] = useState<Product|null>(null);
  const [query,setQuery] = useState("");
  const [cat,setCat] = useState("Semua");
  const [sort,setSort] = useState("populer");
  const [promoOnly,setPromoOnly] = useState(false);
  const [under1jt,setUnder1jt] = useState(false);
  const [wishOnly,setWishOnly] = useState(false);
  const [showCount,setShowCount] = useState(PAGE);
  const [wish,setWish] = useState<string[]>([]);
  const [cart,setCart] = useState<CartItem[]>([{id:"PRD-002",color:"#7d8f6d",qty:2}]);
  const [toast,setToast] = useState("");
  const [lookPick,setLookPick] = useState<Product>(CATALOG[0]);
  const [lookRoom,setLookRoom] = useState("tamu");
  const [orderSent,setOrderSent] = useState(false);
  const [promoInput,setPromoInput] = useState("");
  const [promoApplied,setPromoApplied] = useState(false);
  const [promoMsg,setPromoMsg] = useState("");
  const [secretTaps,setSecretTaps] = useState(0);

  useEffect(()=>{ setShowCount(PAGE); },[query,cat,sort,promoOnly,under1jt,wishOnly]);

  const filtered = useMemo(()=>{
    let list = CATALOG.filter(p =>
      (cat==="Semua" || p.category===cat) &&
      (!promoOnly || !!p.compareAt) &&
      (!under1jt || p.price < 1000000) &&
      (!wishOnly || wish.includes(p.id)) &&
      (p.name+" "+p.brand+" "+p.category+" "+p.room+" "+p.material).toLowerCase().includes(query.toLowerCase())
    );
    if(sort==="populer") list=[...list].sort((a,b)=>b.sold-a.sold);
    if(sort==="murah") list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==="mahal") list=[...list].sort((a,b)=>b.price-a.price);
    if(sort==="diskon") list=[...list].sort((a,b)=>discountOf(b)-discountOf(a));
    if(sort==="rating") list=[...list].sort((a,b)=>b.rating-a.rating);
    return list;
  },[query,cat,sort,promoOnly,under1jt,wishOnly,wish]);

  const cartCount = cart.reduce((s,i)=>s+i.qty,0);
  const cartTotal = cart.reduce((s,i)=>{ const p=CATALOG.find(x=>x.id===i.id)!; return s+p.price*i.qty; },0);
  const promoCut = promoApplied ? Math.round(cartTotal * 0.1) : 0;
  const shipping = cartTotal - promoCut >= 1000000 || cart.length===0 ? 0 : 99000;
  const grandTotal = cartTotal - promoCut + shipping;
  const toFreeShip = Math.max(0, 1000000 - (cartTotal - promoCut));

  const notify = (msg:string)=>{ setToast(msg); window.setTimeout(()=>setToast(""),2600); };
  const addToCart = (p:Product,color:string,qty:number)=>{
    setCart(prev=>{
      const ex = prev.find(i=>i.id===p.id && i.color===color);
      if(ex) return prev.map(i=>i===ex?{...i,qty:Math.min(p.stock,i.qty+qty)}:i);
      return [...prev,{id:p.id,color,qty:Math.min(p.stock,qty)}];
    });
    setOrderSent(false);
    notify(`${p.name} masuk keranjang`);
  };
  const toggleWish = (id:string)=> setWish(w=> w.includes(id)? w.filter(x=>x!==id):[...w,id]);
  const go = (v:View)=>{ setView(v); setDetail(null); window.scrollTo({top:0}); };
  const openDetail = (p:Product)=>{ setDetail(p); window.scrollTo({top:0}); };
  const scrollCatalog = ()=> document.getElementById("katalog")?.scrollIntoView({behavior:"smooth"});
  const resetFilters = ()=>{ setQuery(""); setCat("Semua"); setPromoOnly(false); setUnder1jt(false); setWishOnly(false); };
  const hasFilter = query || cat!=="Semua" || promoOnly || under1jt || wishOnly;
  const look = LOOKS.find(l=>l.id===lookRoom) ?? LOOKS[0];
  const lookItems = look.items.map(i=>byId(i.id));
  const lookTotal = lookItems.reduce((s,p)=>s+p.price,0);
  const pickRoom = (l:Look)=>{ setLookRoom(l.id); setLookPick(byId(l.items[0].id)); };
  /* Pintu tersembunyi ke halaman Data & API: ketuk ikon kecil di profil/footer 5× */
  const tapSecret = ()=>{
    const next = secretTaps + 1;
    if(next >= 5){ setSecretTaps(0); go("data"); }
    else setSecretTaps(next);
  };

  return (
    <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-[var(--bg)]"
      style={{boxSizing:"border-box",paddingTop:"var(--safe-area-inset-top)"}}>

      {/* ---------- Header ---------- */}
      <header data-safe-area-sticky-top className="sticky z-40 bg-[var(--bg)]/90 backdrop-blur"
        style={{top:"var(--safe-area-inset-top)"}}>
        <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-4 py-3 sm:px-6">
          <button onClick={()=>go("home")} className="flex items-center gap-2" aria-label="Ruang, ke beranda">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-[var(--sage-dark)] text-white"><Armchair size={19}/></span>
            <span className="font-display text-[22px] font-bold leading-none">ruang<span className="text-[var(--orange)]">.</span></span>
          </button>
          <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
            {([["home","Beranda"],["look","Shop The Look"],["profile","Profil"]] as [View,string][]).map(([v,label])=>(
              <button key={v} onClick={()=>go(v)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${view===v&&!detail?"bg-[var(--sage-dark)] text-white":"bg-[var(--sage-soft)]/70 text-[var(--sage-deep)] hover:bg-[var(--sage-soft)]"}`}>{label}</button>
            ))}
            <button onClick={()=>{ go("home"); setWishOnly(true); }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${view==="home"&&wishOnly&&!detail?"bg-[var(--sage-dark)] text-white":"bg-[var(--sage-soft)]/70 text-[var(--sage-deep)] hover:bg-[var(--sage-soft)]"}`}>Wishlist</button>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full bg-[var(--sage-soft)] px-3 py-1.5 text-xs font-bold text-[var(--sage-deep)] lg:flex">
              <Truck size={14}/> Gratis ongkir di atas Rp1 jt
            </span>
            <button onClick={()=>{ go("home"); setWishOnly(true); }} aria-label={`Wishlist, ${wish.length} produk`}
              className="relative grid h-11 w-11 place-items-center rounded-full bg-[var(--surface)] shadow-sm ring-1 ring-[var(--line)]">
              <Heart size={20} className={wish.length?"text-[var(--orange)]":""} fill={wish.length?"currentColor":"none"}/>
              {wish.length>0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--sage-dark)] px-1 text-[11px] font-extrabold text-white">{wish.length}</span>}
            </button>
            <button onClick={()=>go("cart")} aria-label={`Keranjang, ${cartCount} item`}
              className="relative grid h-11 w-11 place-items-center rounded-full bg-[var(--surface)] shadow-sm ring-1 ring-[var(--line)]">
              <ShoppingBag size={20}/>
              {cartCount>0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--orange)] px-1 text-[11px] font-extrabold text-white">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 pb-32 sm:px-6 md:pb-16">
        {detail ? (
          <Detail key={detail.id} p={detail} wished={wish.includes(detail.id)} onWish={()=>toggleWish(detail.id)}
            wish={wish} onToggleWish={toggleWish}
            onBack={()=>setDetail(null)}
            onOpen={openDetail}
            onAddProduct={(p)=>addToCart(p,p.colors[0],1)}
            onAdd={(c,q)=>addToCart(detail,c,q)}
            onBuy={(c,q)=>{ addToCart(detail,c,q); go("cart"); }} />
        ) : view==="home" ? (
          <>
            {/* ---------- Hero / Discover ---------- */}
            <section className="pop pt-2">
              <div className="grid items-end gap-3 md:grid-cols-[1fr_auto]">
                <h1 className="max-w-xl text-[clamp(30px,6vw,52px)] font-extrabold leading-[1.05] tracking-tight">
                  Temukan furniture unik untuk rumahmu
                </h1>
                <p className="max-w-xs text-sm leading-relaxed text-[var(--muted)]">
                  {CATALOG.length} produk tren terlaris — sofa fabric, dapur sage, vanity kamar mandi, set teras rotan, sampai meja gaming — dengan harga transparan.
                </p>
              </div>

              <div className="mt-5 flex gap-2">
                <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-3 ring-1 ring-[var(--line)]">
                  <Search size={18} className="shrink-0 text-[var(--muted)]"/>
                  <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari sofa, dapur, vanity, teras, gaming…"
                    className="w-full min-w-0 bg-transparent text-sm font-medium outline-none placeholder:text-[var(--muted)]" aria-label="Cari furniture"/>
                  {query && <button onClick={()=>setQuery("")} aria-label="Hapus pencarian" className="shrink-0"><X size={16}/></button>}
                </label>
                <label className="flex shrink-0 items-center gap-1.5 rounded-[20px] bg-[var(--sage)] px-3.5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(74,90,65,0.20)] sm:px-4">
                  <SlidersHorizontal size={16} className="shrink-0"/>
                  <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Urutkan produk"
                    className="cursor-pointer bg-transparent outline-none [&>option]:text-black">
                    <option value="populer">Terlaris</option>
                    <option value="murah">Termurah</option>
                    <option value="mahal">Termahal</option>
                    <option value="diskon">Diskon</option>
                    <option value="rating">Rating</option>
                  </select>
                </label>
              </div>

              {/* Promo banner — PNG cutout transparan "pop" keluar frame; latar gradasi sage
                  memudar halus ke krem halaman, halo lembut di belakang kursi */}
              <div className="relative mb-12 mt-6 sm:mb-10 sm:mt-16">
                <div aria-hidden="true" className="absolute -right-6 -top-10 h-56 w-56 rounded-full bg-[var(--sage)]/35 blur-3xl"/>
                <div aria-hidden="true" className="absolute -left-8 bottom-0 h-44 w-44 rounded-full bg-[#f0dfc2]/70 blur-3xl"/>
                <div className="relative flex min-h-[400px] items-start overflow-visible rounded-[36px] text-white shadow-[0_28px_56px_rgba(74,90,65,0.24)] sm:min-h-[330px] sm:items-center"
                  style={{background:"linear-gradient(128deg,#b3c2a4 0%,var(--sage) 42%,#a9bb97 72%,#ddd9bd 100%)"}}>
                  {/* kilau + lingkaran halo, menyatu dengan gradasi */}
                  <div aria-hidden="true" className="absolute inset-0 rounded-[36px]"
                    style={{background:"radial-gradient(520px 300px at 82% 18%,rgba(255,252,240,0.55),transparent 62%),radial-gradient(420px 260px at 8% 96%,rgba(74,90,65,0.28),transparent 65%)"}}/>
                  <div aria-hidden="true" className="absolute right-[3%] top-[16%] h-[68%] aspect-square rounded-full bg-[#f6efdc]/45 ring-1 ring-white/40 backdrop-blur-[2px] sm:right-[7%] sm:top-1/2 sm:h-[86%] sm:-translate-y-1/2"/>
                  <div className="relative z-10 max-w-[80%] p-6 pb-24 sm:max-w-[52%] sm:p-9 sm:pb-9">
                    <p className="text-[clamp(34px,7vw,56px)] font-extrabold leading-none drop-shadow-sm">Get<br/>70% OFF</p>
                    <p className="mt-3 text-sm font-medium text-white/90">Pakai kode <b className="rounded-md bg-white/25 px-2 py-0.5 tracking-widest">SUMMER22</b></p>
                    <button onClick={()=>{setCat("Kursi"); scrollCatalog();}}
                      className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[var(--sage-deep)] shadow-lg">
                      Belanja sekarang <ArrowRight size={16}/>
                    </button>
                  </div>
                  {/* Kursi cutout: keluar frame bawah-kanan di mobile, atas-kanan di desktop */}
                  <button onClick={()=>openDetail(CATALOG[2])} aria-label={`Lihat ${CATALOG[2].name}, ${rp(CATALOG[2].price)}`}
                    className="floaty absolute -bottom-10 -right-2 z-20 w-[68%] max-w-[320px] sm:-top-16 sm:bottom-auto sm:right-6 sm:w-[45%] sm:max-w-[430px]">
                    <img src={heroCutout} alt="Armchair Rotan Alami"
                      className="w-full drop-shadow-[0_34px_28px_rgba(58,72,50,0.42)]"/>
                  </button>
                  <button onClick={()=>openDetail(CATALOG[2])}
                    className="absolute bottom-5 left-5 z-30 flex items-center gap-1.5 rounded-full bg-white/90 py-1.5 pl-3 pr-2 text-xs font-extrabold text-[var(--ink)] shadow-lg backdrop-blur sm:left-auto sm:right-8 sm:bottom-6">
                    Armchair Rotan · {rp(CATALOG[2].price)}
                    <span className="h-2 w-2 rounded-full bg-[var(--orange)]"/>
                  </button>
                </div>
              </div>

              {/* Categories — pil soft (bukan putih) saat tidak dipilih; baris bisa digeser
                  di layar kecil (touch-pan-x + snap), label muat di dalam pil */}
              <DragScrollRow label="Kategori, geser atau seret untuk melihat semua" outerClassName="mt-2"
                innerClassName="lg:grid lg:grid-cols-12 lg:overflow-visible lg:gap-2">
                {CATEGORIES.map(({name,icon:Icon})=>{
                  const count = name==="Semua" ? CATALOG.length : CATALOG.filter(p=>p.category===name).length;
                  const active = cat===name;
                  return (
                    <button key={name} role="tab" aria-selected={active} onClick={()=>setCat(name)}
                      className={`flex w-[80px] flex-[0_0_auto] shrink-0 snap-start flex-col items-center gap-1 rounded-[26px] px-1.5 py-3 ring-1 transition sm:w-[92px] lg:w-auto lg:min-w-0 ${active?"bg-[var(--sage-dark)] text-white shadow-[0_12px_26px_rgba(74,90,65,0.28)] ring-[var(--sage-dark)]":"bg-[var(--sage-soft)]/75 text-[var(--sage-deep)] ring-[var(--sage)]/35 hover:bg-[var(--sage-soft)]"}`}>
                      <Icon size={24} strokeWidth={1.7}/>
                      <span className="flex min-h-[26px] items-center text-center text-[10.5px] font-bold leading-[1.15] [overflow-wrap:anywhere]">{name}</span>
                      <span className={`text-[10px] font-semibold leading-none ${active?"text-white/75":"text-[var(--sage-dark)]/80"}`}>{count} produk</span>
                    </button>
                  );
                })}
                <span aria-hidden="true" className="w-2 flex-[0_0_auto] lg:hidden"/>
              </DragScrollRow>

              {/* Filter cepat */}
              <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter cepat">
                {([
                  [promoOnly,setPromoOnly,BadgePercent,"Promo saja"],
                  [under1jt,setUnder1jt,Tag,"Di bawah Rp1 jt"],
                  [wishOnly,setWishOnly,Heart,`Wishlist${wish.length?` (${wish.length})`:""}`],
                ] as const).map(([active,setter,Icon,label])=>(
                  <button key={label} onClick={()=>setter(!active)} aria-pressed={active}
                    className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-extrabold ring-1 transition ${active?"bg-[var(--orange)] text-white ring-[var(--orange)]":"bg-[var(--sage-soft)]/75 text-[var(--sage-deep)] ring-[var(--sage)]/35"}`}>
                    <Icon size={15}/>{label}
                    {active && <X size={13}/>}
                  </button>
                ))}
                {hasFilter && (
                  <button onClick={resetFilters} className="rounded-full px-3 py-2 text-[13px] font-extrabold text-[var(--orange-dark)] underline underline-offset-2">
                    Reset semua
                  </button>
                )}
              </div>
            </section>

            {/* ---------- Catalog ---------- */}
            <section id="katalog" className="mt-8">
              <div className="flex items-end justify-between gap-3">
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  {wishOnly ? "Wishlist kamu" : cat==="Semua" ? "Paling dicari minggu ini" : cat}
                </h2>
                <button onClick={()=>go("look")} className="flex shrink-0 items-center gap-1 text-sm font-bold text-[var(--sage-dark)]">
                  Lihat di ruangan <ChevronRight size={16}/>
                </button>
              </div>
              <p className="mt-1 text-[13px] font-semibold text-[var(--muted)]">
                Menampilkan {Math.min(showCount,filtered.length)} dari {filtered.length} produk
              </p>

              {filtered.length===0 ? (
                <div className="mt-6 rounded-[28px] bg-[var(--surface)] p-8 text-center ring-1 ring-[var(--line)]">
                  <p className="font-bold">{wishOnly && wish.length===0 ? "Wishlist masih kosong — ketuk hati di produk untuk menyimpannya." : "Tidak ada produk yang cocok."}</p>
                  <button onClick={resetFilters} className="mt-3 rounded-full bg-[var(--orange)] px-5 py-2.5 text-sm font-extrabold text-white">Reset pencarian</button>
                </div>
              ) : (
                <>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                    {filtered.slice(0,showCount).map(p=>(
                      <ProductCard key={p.id} p={p} wished={wish.includes(p.id)}
                        onWish={()=>toggleWish(p.id)} onOpen={()=>openDetail(p)}
                        onAdd={()=>addToCart(p,p.colors[0],1)}/>
                    ))}
                  </div>
                  {showCount < filtered.length && (
                    <div className="mt-7 text-center">
                      <button onClick={()=>setShowCount(c=>c+PAGE)}
                        className="rounded-full bg-[var(--sage-dark)] px-7 py-3 text-sm font-extrabold text-white">
                        Muat lebih banyak ({filtered.length - showCount} lagi)
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>

            {/* Clearance + perks */}
            <section className="mt-10 grid gap-4 md:grid-cols-[1.4fr_1fr]">
              <button onClick={()=>{setSort("diskon");setPromoOnly(true);scrollCatalog();}}
                className="relative min-h-44 overflow-hidden rounded-[32px] text-left text-white">
                <img src={lampImg} alt="Lampu Meja Keramik" className="absolute inset-0 h-full w-full object-cover"/>
                <span className="absolute inset-0 bg-gradient-to-r from-[var(--sage-deep)]/85 to-transparent"/>
                <span className="relative block p-6 sm:p-8">
                  <span className="block font-display text-3xl font-bold">Clearance Sale</span>
                  <span className="mt-1 block text-sm font-semibold text-white/85">Diskon hingga 59% — urutkan dari yang terbesar</span>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-4 py-2 text-sm font-extrabold">Lihat diskon <ArrowRight size={15}/></span>
                </span>
              </button>
              <div className="grid gap-4">
                {[[Truck,"Gratis ongkir Jabodetabek","Untuk pembelian di atas Rp1.000.000"],
                  [ShieldCheck,"Garansi rangka 2 tahun","Sofa & kursi kayu solid"],
                  [Sparkles,"Harga transparan","Harga coret & promo jelas di setiap produk"]].map(([Icon,t,d]:any)=>(
                  <div key={t} className="flex items-center gap-4 rounded-[24px] bg-[var(--surface)] p-4 ring-1 ring-[var(--line)]">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[var(--sage-soft)] text-[var(--sage-deep)]"><Icon size={20}/></span>
                    <span><b className="block text-sm">{t}</b><span className="text-xs text-[var(--muted)]">{d}</span></span>
                  </div>
                ))}
              </div>
            </section>

            <footer className="mt-12 border-t border-[var(--line)] pt-6 text-center">
              <button onClick={tapSecret} aria-label="Versi aplikasi"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]/80">
                <Database size={13} className="opacity-50"/> ruang. · versi 1.0
                {secretTaps>0 && (
                  <span className="ml-1 flex gap-1" aria-hidden="true">
                    {[0,1,2,3,4].map(i=><span key={i} className={`h-1.5 w-1.5 rounded-full ${i<secretTaps?"bg-[var(--orange)]":"bg-[var(--line)]"}`}/>)}
                  </span>
                )}
              </button>
            </footer>
          </>
        ) : view==="look" ? (
          <section className="pop pt-2">
            <h1 className="text-[clamp(28px,6vw,44px)] font-extrabold leading-tight tracking-tight">Shop The Look</h1>
            <p className="mt-1 max-w-lg text-sm text-[var(--muted)]">Pilih ruangan, lalu ketuk label harga kaca di foto — ruang tamu, kerja, gamer, kamar mandi, dapur, sampai teras semuanya ada di katalog.</p>
            <DragScrollRow label="Pilih ruangan, geser atau seret untuk melihat semua" outerClassName="mt-5">
              {LOOKS.map(l=>{
                const Icon = l.icon;
                return (
                  <button key={l.id} role="tab" aria-selected={lookRoom===l.id} onClick={()=>pickRoom(l)}
                    className={`flex flex-[0_0_auto] shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-extrabold ring-1 transition ${lookRoom===l.id?"bg-[var(--sage-dark)] text-white ring-[var(--sage-dark)]":"bg-[var(--sage-soft)]/75 text-[var(--sage-deep)] ring-[var(--sage)]/35"}`}>
                    <Icon size={16} className="shrink-0"/>{l.title}
                    <span className={`text-[11px] font-bold ${lookRoom===l.id?"text-white/70":"text-[var(--sage-deep)]/60"}`}>{l.items.length} item</span>
                  </button>
                );
              })}
              <span aria-hidden="true" className="w-2 flex-[0_0_auto]"/>
            </DragScrollRow>
            <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_1.05fr]">
              <div>
                <div key={look.id} className="pop relative overflow-hidden rounded-[40px] shadow-[0_24px_50px_rgba(74,90,65,0.22)] ring-1 ring-[var(--line)]">
                  <img src={look.image} alt={look.alt} className="aspect-[4/5] w-full object-cover"/>
                  <span className="absolute left-4 top-4 rounded-full bg-white/35 px-3.5 py-1.5 text-xs font-extrabold text-[var(--sage-deep)] ring-1 ring-white/50 backdrop-blur-md">{look.title}</span>
                  {look.items.map(({id,label,x,y})=>{
                    const p = byId(id);
                    const active = lookPick.id===p.id;
                    return (
                    <button key={id} onClick={()=>setLookPick(p)} style={{left:x,top:y}} aria-pressed={active}
                      aria-label={`${p.name}, ${rp(p.price)}`}
                      className={`absolute flex max-w-[58%] items-center gap-1.5 rounded-full py-1.5 pl-3 pr-2 text-left text-[11px] font-extrabold shadow-lg ring-1 backdrop-blur-md transition sm:text-xs ${active?"bg-[var(--orange)] text-white ring-[var(--orange)]":"bg-[var(--sage-deep)]/40 text-white ring-white/45 hover:bg-[var(--sage-deep)]/60"}`}>
                      <span className="[overflow-wrap:anywhere]">{label} <span className={active?"text-white/85":"text-white/75"}>{rpShort(p.price)}</span></span>
                      <span className={`h-2 w-2 shrink-0 rounded-full ring-2 ${active?"bg-white ring-white/40":"bg-[var(--orange)] ring-white/50"}`}/>
                    </button>
                    );
                  })}
                  {/* Kartu produk melayang di bawah foto, seperti contoh */}
                  <div key={lookPick.id} className="pop absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-[26px] bg-white/90 p-2.5 shadow-xl ring-1 ring-white/60 backdrop-blur-md">
                    <button onClick={()=>openDetail(lookPick)} className="shrink-0" aria-label={`Lihat detail ${lookPick.name}`}>
                      <img src={lookPick.image} alt={lookPick.name} className="h-14 w-14 rounded-[18px] object-cover"/>
                    </button>
                    <div className="min-w-0 flex-1">
                      <button onClick={()=>openDetail(lookPick)} className="block max-w-full truncate text-left text-sm font-extrabold">{lookPick.name}</button>
                      <p className="truncate text-xs font-semibold text-[var(--muted)]">({lookPick.material.split(",")[0]})</p>
                      <p className="text-sm font-extrabold text-[var(--sage-deep)]">{rp(lookPick.price)}</p>
                    </div>
                    <button onClick={()=>{ addToCart(lookPick,lookPick.colors[0],1); go("cart"); }}
                      className="shrink-0 rounded-full bg-[var(--orange)] px-5 py-3 text-sm font-extrabold text-white shadow-md">Buy Now</button>
                  </div>
                </div>
                {/* Daftar isi ruangan — mudah diketuk di layar kecil */}
                <p className="mt-5 text-sm font-extrabold">Isi {look.title} <span className="font-semibold text-[var(--muted)]">— semua bisa dibeli dari katalog</span></p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {lookItems.map(p=>(
                    <button key={p.id} onClick={()=>setLookPick(p)} aria-pressed={lookPick.id===p.id}
                      className={`flex items-center gap-3 rounded-[20px] p-2.5 text-left ring-1 transition ${lookPick.id===p.id?"bg-[var(--sage-soft)] ring-[var(--sage-dark)]":"bg-[var(--surface)] ring-[var(--line)]"}`}>
                      <img src={p.image} alt={p.name} className="h-12 w-12 shrink-0 rounded-[14px] object-cover"/>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-extrabold">{p.name}</span>
                        <span className="block text-xs font-bold text-[var(--muted)]">{rp(p.price)}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <article key={lookPick.id} className="pop hidden overflow-hidden rounded-[32px] bg-[var(--surface)] shadow-[0_14px_36px_rgba(74,90,65,0.10)] ring-1 ring-[var(--line)] lg:block">
                  <img src={lookPick.image} alt={lookPick.name} className="aspect-[16/9] w-full object-cover"/>
                  <div className="p-5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--orange-dark)]">{lookPick.brand} · {lookPick.room}</p>
                    <div className="mt-1 flex items-start justify-between gap-3">
                      <h2 className="text-xl font-extrabold leading-snug">{lookPick.name}</h2>
                      <p className="shrink-0 text-lg font-extrabold">{rp(lookPick.price)}</p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{lookPick.desc}</p>
                    <div className="mt-4 flex gap-2">
                      <button onClick={()=>addToCart(lookPick,lookPick.colors[0],1)}
                        className="flex-1 rounded-full bg-[var(--orange)] py-3 text-sm font-extrabold text-white">Tambah ke keranjang</button>
                      <button onClick={()=>openDetail(lookPick)}
                        className="rounded-full bg-[var(--sage-soft)] px-5 py-3 text-sm font-extrabold text-[var(--sage-deep)]">Detail</button>
                    </div>
                  </div>
                </article>
                <div className="rounded-[28px] bg-[var(--sage-deep)] p-5 text-white">
                  <p className="font-display text-xl font-bold">Satu ruangan, satu klik</p>
                  <p className="mt-1 text-sm text-white/80">Ambil semua {lookItems.length} item di {look.title} sekaligus — total {rp(lookTotal)}.</p>
                  <button onClick={()=>{ lookItems.forEach(p=>addToCart(p,p.colors[0],1)); notify(`Set ${look.title} masuk keranjang`); }}
                    className="mt-4 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[var(--sage-deep)]">Tambahkan set {look.title}</button>
                </div>
              </div>
            </div>
          </section>
        ) : view==="cart" ? (
          <section className="pop mx-auto max-w-2xl pt-2">
            <h1 className="text-[clamp(28px,6vw,44px)] font-extrabold tracking-tight">Keranjang</h1>
            {cart.length===0 ? (
              <div className="mt-6 rounded-[28px] bg-[var(--surface)] p-8 text-center ring-1 ring-[var(--line)]">
                <ShoppingBag className="mx-auto text-[var(--muted)]" size={36}/>
                <p className="mt-3 font-bold">Keranjangmu masih kosong.</p>
                <button onClick={()=>go("home")} className="mt-4 rounded-full bg-[var(--orange)] px-6 py-3 text-sm font-extrabold text-white">Lihat katalog</button>
              </div>
            ) : (
              <>
                <div className="mt-5 rounded-[24px] bg-[var(--surface)] p-4 ring-1 ring-[var(--line)]">
                  <p className="flex items-center gap-2 text-sm font-extrabold">
                    <Truck size={17} className="text-[var(--sage-dark)]"/>
                    {toFreeShip>0 ? <>Belanja {rp(toFreeShip)} lagi untuk <span className="text-[var(--orange-dark)]">gratis ongkir</span></> : <span className="text-[var(--sage-dark)]">Kamu dapat gratis ongkir!</span>}
                  </p>
                  <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-[var(--surface2)]" role="progressbar"
                    aria-valuenow={Math.min(100,Math.round((cartTotal-promoCut)/10000))} aria-valuemin={0} aria-valuemax={100} aria-label="Kemajuan gratis ongkir">
                    <div className="h-full rounded-full bg-[var(--orange)] transition-all duration-500"
                      style={{width:`${Math.min(100,(cartTotal-promoCut)/10000)}%`}}/>
                  </div>
                </div>

                <div className="mt-4 grid gap-3">
                  {cart.map((item,idx)=>{
                    const p = CATALOG.find(x=>x.id===item.id)!;
                    return (
                      <article key={item.id+item.color} className="flex gap-4 rounded-[28px] bg-[var(--surface)] p-3 ring-1 ring-[var(--line)]">
                        <button onClick={()=>openDetail(p)} className="shrink-0" aria-label={`Lihat ${p.name}`}>
                          <img src={p.image} alt={p.name} className="h-24 w-24 rounded-[20px] object-cover"/>
                        </button>
                        <div className="min-w-0 flex-1 py-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h2 className="font-extrabold leading-snug [overflow-wrap:anywhere]">{p.name}</h2>
                              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
                                <span className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10" style={{background:item.color}}/> {p.brand} · stok {p.stock}
                              </p>
                            </div>
                            <button aria-label={`Hapus ${p.name}`} onClick={()=>setCart(c=>c.filter((_,i)=>i!==idx))}
                              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--surface2)] text-[var(--muted)]"><Trash2 size={16}/></button>
                          </div>
                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1 rounded-full bg-[var(--surface2)] p-1">
                              <button aria-label="Kurangi jumlah" className="grid h-8 w-8 place-items-center rounded-full bg-white"
                                onClick={()=>setCart(c=>c.map((it,i)=>i===idx?{...it,qty:Math.max(1,it.qty-1)}:it))}><Minus size={15}/></button>
                              <span className="w-7 text-center text-sm font-extrabold">{item.qty}</span>
                              <button aria-label="Tambah jumlah" disabled={item.qty>=p.stock}
                                className="grid h-8 w-8 place-items-center rounded-full bg-white disabled:opacity-35"
                                onClick={()=>setCart(c=>c.map((it,i)=>i===idx?{...it,qty:Math.min(p.stock,it.qty+1)}:it))}><Plus size={15}/></button>
                            </div>
                            <p className="font-extrabold">{rp(p.price*item.qty)}</p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-[28px] bg-[var(--surface)] p-5 ring-1 ring-[var(--line)]">
                  {promoApplied ? (
                    <p className="flex items-center justify-between gap-2 rounded-[16px] bg-[var(--sage-soft)] px-4 py-3 text-sm font-extrabold text-[var(--sage-deep)]">
                      <span className="flex items-center gap-2"><BadgePercent size={17}/> SUMMER22 aktif — potongan 10%</span>
                      <button onClick={()=>{setPromoApplied(false);setPromoMsg("");}} aria-label="Hapus kode promo" className="shrink-0"><X size={16}/></button>
                    </p>
                  ) : (
                    <div>
                      <div className="flex gap-2">
                        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-[var(--bg)] px-4 py-2.5 ring-1 ring-[var(--line)]">
                          <Tag size={16} className="shrink-0 text-[var(--muted)]"/>
                          <input value={promoInput} onChange={e=>setPromoInput(e.target.value.toUpperCase())}
                            placeholder="Kode promo (coba SUMMER22)" aria-label="Kode promo"
                            className="w-full min-w-0 bg-transparent text-sm font-bold uppercase tracking-wider outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-[var(--muted)]"/>
                        </label>
                        <button onClick={()=>{
                            if(promoInput.trim()==="SUMMER22"){ setPromoApplied(true); setPromoMsg(""); }
                            else setPromoMsg("Kode tidak dikenal. Coba SUMMER22 dari banner promo.");
                          }}
                          className="shrink-0 rounded-full bg-[var(--sage-dark)] px-5 py-2.5 text-sm font-extrabold text-white">Pakai</button>
                      </div>
                      {promoMsg && <p role="status" className="mt-2 text-[13px] font-semibold text-[var(--orange-dark)]">{promoMsg}</p>}
                    </div>
                  )}

                  <dl className="mt-4 grid gap-2 text-sm font-semibold">
                    <div className="flex justify-between"><dt className="text-[var(--muted)]">Subtotal</dt><dd>{rp(cartTotal)}</dd></div>
                    {promoCut>0 && <div className="flex justify-between text-[var(--sage-dark)]"><dt>Potongan SUMMER22</dt><dd>−{rp(promoCut)}</dd></div>}
                    <div className="flex justify-between"><dt className="text-[var(--muted)]">Ongkir</dt><dd>{shipping===0?"Gratis":rp(shipping)}</dd></div>
                    <div className="flex justify-between border-t border-dashed border-[var(--line)] pt-3 text-base font-extrabold">
                      <dt>Total bayar</dt><dd>{rp(grandTotal)}</dd>
                    </div>
                  </dl>
                  {orderSent ? (
                    <div className="mt-4 rounded-[20px] bg-[var(--sage-soft)] p-4 text-sm font-semibold text-[var(--sage-deep)]">
                      <p className="flex items-center gap-2 font-extrabold"><Check size={17}/> Format pesanan siap dikirim</p>
                      <p className="mt-1 leading-relaxed">Ini mode demo: pesanan belum terkirim ke Spreadsheet. Setelah URL Web App GAS diisi, tombol ini memanggil <code>POST ?action=order</code> dan pesanan tercatat di tab <b>Pesanan</b>.</p>
                      <button onClick={()=>go("profile")} className="mt-3 rounded-full bg-[var(--sage-dark)] px-4 py-2 text-xs font-extrabold text-white">Buka profil</button>
                    </div>
                  ) : (
                    <button onClick={()=>setOrderSent(true)} className="mt-4 w-full rounded-full bg-[var(--orange)] py-3.5 font-extrabold text-white">
                      Checkout · {rp(grandTotal)}
                    </button>
                  )}
                </div>
              </>
            )}
          </section>
        ) : view==="profile" ? (
          <Profile wishCount={wish.length} cartCount={cartCount} cartTotal={cartTotal}
            secretTaps={secretTaps} onSecretTap={tapSecret}
            onWish={()=>{ go("home"); setWishOnly(true); }}
            onCart={()=>go("cart")} onLook={()=>go("look")}/>
        ) : (
          <DataView onShop={()=>go("home")} onProfile={()=>go("profile")}/>
        )}
      </main>

      {/* ---------- Bottom nav (mobile): 5 menu, keranjang oranye terangkat di tengah.
          Ikon & label tidak aktif sage gelap #44543D di atas pil krem-sage — tidak putih. ---------- */}
      <nav aria-label="Navigasi bawah" className="fixed inset-x-0 bottom-0 z-40 md:hidden">
        <div className="mx-3 mb-3 flex items-end justify-between rounded-[32px] bg-[#eef0e0]/95 px-1.5 pb-2 pt-2 shadow-[0_18px_40px_rgba(68,84,61,0.28)] ring-1 ring-[var(--sage)]/45 backdrop-blur-md">
          {([
            { key:"home", Icon:Home, label:"Beranda", active:view==="home"&&!wishOnly&&!detail,
              onClick:()=>{ setWishOnly(false); go("home"); } },
            { key:"look", Icon:Sparkles, label:"Look", active:view==="look"&&!detail,
              onClick:()=>go("look") },
            { key:"cart", Icon:ShoppingBag, label:"Keranjang", active:view==="cart"&&!detail,
              onClick:()=>go("cart") },
            { key:"wish", Icon:Heart, label:"Wishlist", active:view==="home"&&wishOnly&&!detail,
              onClick:()=>{ go("home"); setWishOnly(true); } },
            { key:"profile", Icon:User, label:"Profil", active:(view==="profile"||view==="data")&&!detail,
              onClick:()=>go("profile") },
          ]).map(({key,Icon,label,active,onClick})=>(
            <button key={key} onClick={onClick} aria-current={active?"page":undefined}
              aria-label={key==="cart"?`Keranjang, ${cartCount} item`:key==="wish"?`Wishlist, ${wish.length} produk`:label}
              className={`relative flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-2xl px-1 py-1.5 text-[11px] ${key==="cart"?"-mt-7":""} ${active?"font-extrabold text-[#33402c]":"font-bold text-[#44543d]"}`}>
              <span className={`relative grid place-items-center rounded-full transition ${key==="cart"
                ? "h-14 w-14 bg-[var(--orange)] text-white shadow-[0_12px_24px_rgba(217,111,30,0.45)] ring-4 ring-[#eef0e0]"
                : active
                  ? "h-9 w-11 bg-[#d3dec0] text-[#33402c] ring-1 ring-[var(--sage-dark)]/50"
                  : "h-9 w-11 bg-[#e2e8d6] text-[#44543d] ring-1 ring-[var(--sage)]/35"}`}>
                <Icon size={key==="cart"?24:20} strokeWidth={active?2.4:2.1}
                  fill={key==="wish"&&wish.length?"currentColor":"none"}/>
                {key==="wish"&&wish.length>0 && <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--sage-dark)] px-1 text-[11px] font-extrabold text-white">{wish.length}</span>}
              </span>
              <span className="max-w-full truncate">{label}</span>
              {key==="cart"&&cartCount>0 && <span className="absolute right-1/2 top-0 grid h-5 min-w-5 translate-x-8 place-items-center rounded-full bg-[var(--sage-deep)] px-1 text-[11px] font-extrabold text-white ring-2 ring-[#eef0e0]">{cartCount}</span>}
            </button>
          ))}
        </div>
      </nav>

      {toast && (
        <div role="status" className="pop fixed bottom-28 left-1/2 z-50 flex w-max max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-bold text-white shadow-2xl md:bottom-8">
          <Check size={17} className="shrink-0 text-[#a9c79b]"/> <span className="[overflow-wrap:anywhere]">{toast}</span>
          <button onClick={()=>go("cart")} className="shrink-0 font-extrabold text-[var(--orange)]">Lihat</button>
        </div>
      )}
    </div>
  );
}

/* ================= Kartu produk ================= */
function ProductCard({p,wished,onWish,onOpen,onAdd}:{
  p:Product; wished:boolean; onWish:()=>void; onOpen:()=>void; onAdd:()=>void;
}){
  const discount = discountOf(p);
  return (
    <article className="group flex flex-col overflow-hidden rounded-[30px] bg-[var(--surface)] shadow-[0_14px_34px_rgba(74,90,65,0.09)] ring-1 ring-[var(--line)]/60">
      <div className="relative">
        <button onClick={onOpen} className="block w-full" aria-label={`Lihat ${p.name}`}>
          <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.04]"/>
        </button>
        <span className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {p.badge && <span className="rounded-full bg-[var(--sage-deep)]/85 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur">{p.badge}</span>}
          {discount>0 && <span className="rounded-full bg-[var(--orange)] px-2.5 py-1 text-[11px] font-extrabold text-white">-{discount}%</span>}
        </span>
        <button onClick={onWish} aria-label={wished?`Hapus ${p.name} dari wishlist`:`Simpan ${p.name} ke wishlist`}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition ${wished?"bg-[var(--orange)] text-white":"bg-white/85 text-[var(--ink)]"}`}>
          <Heart size={17} fill={wished?"currentColor":"none"}/>
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--orange-dark)]">{p.brand} · {p.room}</p>
        <button onClick={onOpen} className="mt-1 text-left font-bold leading-snug [overflow-wrap:anywhere]">{p.name}</button>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[var(--muted)]">
          <span className="flex items-center gap-1"><Star size={13} className="fill-[#e8b04b] text-[#e8b04b]"/>{p.rating.toFixed(1).replace(".",",")}</span>
          <span>· terjual {p.sold.toLocaleString("id-ID")}</span>
          {p.stock<=5 && <span className="font-extrabold text-[var(--orange-dark)]">· sisa {p.stock}!</span>}
        </p>
        <div className="mt-2 flex gap-1.5" aria-hidden="true">
          {p.colors.map(c=><span key={c} className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10" style={{background:c}}/>)}
        </div>
        <div className="mt-auto pt-3">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-extrabold">{rp(p.price)}</span>
            {p.compareAt && <span className="text-xs font-semibold text-[var(--muted)] line-through">{rp(p.compareAt)}</span>}
          </div>
          <button onClick={onAdd}
            className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--sage-soft)] py-2.5 text-sm font-extrabold text-[var(--sage-deep)] transition hover:bg-[var(--orange)] hover:text-white">
            <ShoppingBag size={16}/> Tambah
          </button>
        </div>
      </div>
    </article>
  );
}

/* ================= Detail produk ================= */
function Detail({p,wished,onWish,wish,onToggleWish,onBack,onOpen,onAddProduct,onAdd,onBuy}:{
  p:Product; wished:boolean; onWish:()=>void; wish:string[]; onToggleWish:(id:string)=>void;
  onBack:()=>void; onOpen:(p:Product)=>void; onAddProduct:(p:Product)=>void;
  onAdd:(color:string,qty:number)=>void; onBuy:(color:string,qty:number)=>void;
}){
  const [color,setColor] = useState(p.colors[0]);
  const [qty,setQty] = useState(1);
  const [angle,setAngle] = useState(0);
  const discount = discountOf(p);
  const related = CATALOG.filter(x=>x.id!==p.id && (x.category===p.category || x.room===p.room)).slice(0,3);
  return (
    <section className="pop pt-2">
      <div className="flex items-center justify-between gap-3">
        <button onClick={onBack} className="flex items-center gap-2 rounded-full bg-[var(--surface)] py-2 pl-3 pr-4 text-sm font-extrabold ring-1 ring-[var(--line)]">
          <ArrowLeft size={17}/> Kembali
        </button>
        <p className="hidden text-sm font-bold text-[var(--muted)] sm:block">{p.category} <span className="mx-1">›</span> {p.room}</p>
        <button onClick={onWish} aria-label={wished?"Hapus dari wishlist":"Simpan ke wishlist"}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 ring-[var(--line)] ${wished?"bg-[var(--orange)] text-white":"bg-[var(--surface)]"}`}>
          <Heart size={19} fill={wished?"currentColor":"none"}/>
        </button>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2 lg:gap-5">
        <div className="relative overflow-hidden rounded-[40px] bg-[var(--surface)] shadow-[0_20px_44px_rgba(74,90,65,0.14)] ring-1 ring-[var(--line)]/60">
          <img src={p.image} alt={p.name}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 lg:aspect-auto lg:h-full lg:min-h-[520px]"
            style={{transform:`scale(${1+angle*0.04}) rotate(${angle*1.2}deg)`}}/>
          {discount>0 && <span className="absolute left-4 top-4 rounded-full bg-[var(--orange)] px-3 py-1 text-xs font-extrabold text-white">-{discount}%</span>}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/85 p-1.5 shadow backdrop-blur">
            <span className="pl-2 text-[11px] font-extrabold tracking-wider text-[var(--muted)]">360°</span>
            {[-2,-1,0,1,2].map(a=>(
              <button key={a} onClick={()=>setAngle(a)} aria-label={`Sudut pandang ${a+3} dari 5`} aria-pressed={angle===a}
                className={`h-3 w-3 rounded-full transition ${angle===a?"scale-125 bg-[var(--orange)]":"bg-[var(--sage)]/50"}`}/>
            ))}
          </div>
        </div>

        {/* Kotak keterangan di bawah foto (tidak menumpuk/menimpa preview & tombol 360°) */}
        <div className="relative rounded-[36px] bg-[var(--surface)] p-6 shadow-[0_20px_44px_rgba(74,90,65,0.14)] ring-1 ring-[var(--line)]/60 sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--orange-dark)]">{p.brand} · {p.id}</p>
          <h1 className="mt-1 text-[clamp(26px,5vw,40px)] font-extrabold leading-tight tracking-tight">{p.name}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-[var(--muted)]">
            <span className="flex items-center gap-1"><Star size={15} className="fill-[#e8b04b] text-[#e8b04b]"/>{p.rating.toFixed(1).replace(".",",")}</span>
            <span>· terjual {p.sold.toLocaleString("id-ID")}</span>
            {p.stock<=5 && <span className="font-extrabold text-[var(--orange-dark)]">· sisa {p.stock} unit, buruan!</span>}
          </p>
          <p className="mt-3 leading-relaxed text-[var(--muted)]">{p.desc}</p>

          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {[["Material",p.material],["Ukuran",p.size],["Ruangan",p.room],["Stok",`${p.stock} unit`]].map(([k,v])=>(
              <div key={k} className="rounded-[18px] bg-[var(--bg)] p-3">
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">{k}</dt>
                <dd className="mt-0.5 font-bold leading-snug">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">Warna</p>
              <div className="mt-2 flex gap-2">
                {p.colors.map(c=>(
                  <button key={c} onClick={()=>setColor(c)} aria-label={`Pilih warna ${c}`} aria-pressed={color===c}
                    className={`h-9 w-9 rounded-full ring-2 ring-offset-2 ring-offset-[var(--surface)] transition ${color===c?"ring-[var(--sage-dark)]":"ring-transparent"}`}
                    style={{background:c}}/>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">Jumlah</p>
              <div className="mt-2 flex items-center gap-1 rounded-full bg-[var(--bg)] p-1">
                <button aria-label="Tambah jumlah" disabled={qty>=p.stock} onClick={()=>setQty(q=>Math.min(p.stock,q+1))}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm disabled:opacity-35"><Plus size={16}/></button>
                <span className="w-8 text-center font-extrabold">{qty}</span>
                <button aria-label="Kurangi jumlah" onClick={()=>setQty(q=>Math.max(1,q-1))} className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm"><Minus size={16}/></button>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-end justify-between gap-3 border-t border-dashed border-[var(--line)] pt-5">
            <div>
              <p className="text-xs font-bold text-[var(--muted)]">Total bayar</p>
              <p className="text-[clamp(24px,5vw,34px)] font-extrabold leading-none">{rp(p.price*qty)}</p>
              {p.compareAt && <p className="mt-1 text-sm font-semibold text-[var(--muted)] line-through">{rp(p.compareAt*qty)}</p>}
            </div>
            <p className="text-sm font-semibold text-[var(--muted)]">{rp(p.price)} / unit</p>
          </div>

          <div className="mt-5 flex gap-2">
            <button onClick={()=>onAdd(color,qty)} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--orange)] py-3.5 font-extrabold text-white">
              <ShoppingBag size={18}/> Add to Cart
            </button>
            <button onClick={()=>onBuy(color,qty)} className="rounded-full bg-[var(--sage-dark)] px-6 py-3.5 font-extrabold text-white">Buy Now</button>
          </div>
          <p className="mt-4 flex items-center gap-2 text-[13px] font-semibold text-[var(--muted)]">
            <Truck size={15} className="shrink-0 text-[var(--sage-dark)]"/>
            {p.price*qty>=1000000 ? "Pesanan ini dapat gratis ongkir Jabodetabek." : `Tambah ${rp(1000000-p.price*qty)} lagi untuk gratis ongkir.`}
          </p>
        </div>
      </div>

      {related.length>0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">Sering dibeli bareng</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {related.map(r=>(
              <ProductCard key={r.id} p={r} wished={wish.includes(r.id)}
                onWish={()=>onToggleWish(r.id)} onOpen={()=>onOpen(r)}
                onAdd={()=>onAddProduct(r)}/>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}

/* ================= Profil (API tersembunyi di footer-nya) ================= */
function Profile({wishCount,cartCount,cartTotal,secretTaps,onSecretTap,onWish,onCart,onLook}:{
  wishCount:number; cartCount:number; cartTotal:number;
  secretTaps:number; onSecretTap:()=>void;
  onWish:()=>void; onCart:()=>void; onLook:()=>void;
}){
  const rows = [
    { icon:Heart, label:"Wishlist", desc:wishCount?`${wishCount} produk tersimpan`:"Belum ada produk tersimpan", onClick:onWish },
    { icon:ShoppingBag, label:"Keranjang", desc:cartCount?`${cartCount} item · ${rp(cartTotal)}`:"Keranjang masih kosong", onClick:onCart },
    { icon:Sparkles, label:"Shop The Look", desc:"6 ruangan: tamu, kerja, gamer, mandi, dapur, teras", onClick:onLook },
  ];
  return (
    <section className="pop mx-auto max-w-2xl pt-2">
      <h1 className="text-[clamp(28px,6vw,44px)] font-extrabold tracking-tight">Profil</h1>
      <div className="mt-5 flex items-center gap-4 rounded-[30px] bg-[var(--sage-soft)]/70 p-5 ring-1 ring-[var(--sage)]/30">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[var(--sage-dark)] text-white"><User size={30}/></span>
        <div className="min-w-0">
          <p className="text-lg font-extrabold">Pengunjung ruang.</p>
          <p className="text-sm font-semibold text-[var(--muted)]">Wishlist &amp; keranjangmu ada di perangkat ini.</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2.5">
        {rows.map(({icon:Icon,label,desc,onClick})=>(
          <button key={label} onClick={onClick}
            className="flex items-center gap-4 rounded-[24px] bg-[var(--sage-soft)]/55 p-4 text-left ring-1 ring-[var(--sage)]/25 transition hover:bg-[var(--sage-soft)]">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[var(--surface)]/80 text-[var(--sage-deep)]"><Icon size={20}/></span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold">{label}</span>
              <span className="block truncate text-[13px] font-semibold text-[var(--muted)]">{desc}</span>
            </span>
            <ChevronRight size={18} className="shrink-0 text-[var(--muted)]"/>
          </button>
        ))}
      </div>
      {/* Footer profil: ikon kecil tersembunyi — ketuk 5× untuk membuka Data & API */}
      <div className="mt-10 text-center">
        <button onClick={onSecretTap} aria-label="Versi aplikasi"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]/70">
          <Database size={13} className="opacity-40"/> ruang. · versi 1.0
          {secretTaps>0 && (
            <span className="ml-1 flex gap-1" aria-hidden="true">
              {[0,1,2,3,4].map(i=><span key={i} className={`h-1.5 w-1.5 rounded-full ${i<secretTaps?"bg-[var(--orange)]":"bg-[var(--line)]"}`}/>)}
            </span>
          )}
        </button>
      </div>
    </section>
  );
}

/* ================= Rancangan Data & API ================= */
function DataView({onShop,onProfile}:{onShop:()=>void; onProfile:()=>void}){
  const [tab,setTab] = useState<"gas"|"sheet"|"drive"|"supabase">("gas");
  const tabs = [["gas","API · GAS"],["sheet","Spreadsheet"],["drive","Google Drive"],["supabase","Pindah ke Supabase"]] as const;
  return (
    <section className="pop pt-2">
      <button onClick={onProfile} className="mb-4 flex items-center gap-2 rounded-full bg-[var(--sage-soft)]/75 py-2 pl-3 pr-4 text-sm font-extrabold text-[var(--sage-deep)] ring-1 ring-[var(--sage)]/35">
        <ArrowLeft size={17}/> Profil
      </button>
      <h1 className="text-[clamp(28px,6vw,44px)] font-extrabold leading-tight tracking-tight">Data &amp; API sementara</h1>
      <p className="mt-2 max-w-2xl leading-relaxed text-[var(--muted)]">
        Aplikasi ini sekarang berjalan dengan data contoh yang bentuknya persis respons GAS.
        Tinggal isi URL Web App GAS di konfigurasi, katalog terbaca dari Spreadsheet dan foto dari Drive —
        lalu nanti data layer yang sama diarahkan ke Supabase tanpa mengubah UI.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[[Database,"Google Spreadsheet","Database sementara: tab Produk, Kategori, Pesanan"],
          [FolderOpen,"Google Drive","Foto produk & banner, diakses lewat foto_url"],
          [Sparkles,"Supabase (nanti)","Postgres + Storage, skema tabelnya sudah disiapkan"]].map(([Icon,t,d]:any)=>(
          <div key={t} className="rounded-[26px] bg-[var(--surface)] p-5 ring-1 ring-[var(--line)]">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--sage-soft)] text-[var(--sage-deep)]"><Icon size={20}/></span>
            <h2 className="mt-3 font-extrabold">{t}</h2><p className="mt-1 text-sm text-[var(--muted)]">{d}</p>
          </div>
        ))}
      </div>

      <div className="no-scrollbar -mx-4 mt-7 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Bagian rancangan API">
        {tabs.map(([id,label])=>(
          <button key={id} role="tab" aria-selected={tab===id} onClick={()=>setTab(id)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-extrabold ring-1 transition ${tab===id?"bg-[var(--sage-dark)] text-white ring-[var(--sage-dark)]":"bg-[var(--sage-soft)]/75 text-[var(--sage-deep)] ring-[var(--sage)]/35"}`}>{label}</button>
        ))}
      </div>

      <div key={tab} className="pop mt-4 overflow-hidden rounded-[30px] bg-[var(--sage-deep)] text-[#e9efe0]">
        {tab==="gas" && (
          <div className="p-5 sm:p-7">
            <h2 className="font-display text-2xl font-bold text-white">Endpoint Google Apps Script</h2>
            <div className="mt-4 grid gap-2 font-mono text-[13px] leading-relaxed">
              {[
                ["GET","?action=products","Semua produk aktif dari tab Produk"],
                ["GET","?action=product&id=PRD-002","Detail satu produk"],
                ["GET","?action=categories","Daftar kategori & ikon"],
                ["GET","?action=looks","Set ruangan untuk Shop The Look"],
                ["POST","?action=order","Simpan pesanan ke tab Pesanan"],
              ].map(([m,path,d])=>(
                <div key={path} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl bg-white/5 px-4 py-3">
                  <span className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${m==="GET"?"bg-[#a9c79b] text-[#24301e]":"bg-[var(--orange)] text-white"}`}>{m}</span>
                  <code className="font-bold text-white [overflow-wrap:anywhere]">{path}</code>
                  <span className="font-sans text-sm text-white/65">{d}</span>
                </div>
              ))}
            </div>
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-black/25 p-4 font-mono text-[12.5px] leading-relaxed">{`// Code.gs — deploy sebagai Web App (akses: Anyone)
function doGet(e) {
  const action = e.parameter.action || 'products';
  const sheet = SpreadsheetApp.getActive()
    .getSheetByName(action === 'categories' ? 'Kategori' : 'Produk');
  const [head, ...rows] = sheet.getDataRange().getValues();
  const data = rows
    .map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])))
    .filter(p => p.aktif === true);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, source: 'spreadsheet', data }))
    .setMimeType(ContentService.MimeType.JSON);
}`}</pre>
          </div>
        )}
        {tab==="sheet" && (
          <div className="p-5 sm:p-7">
            <h2 className="font-display text-2xl font-bold text-white">Struktur Spreadsheet</h2>
            {[
              ["Tab: Produk","id · nama · brand · kategori · ruangan · harga · harga_coret · foto_url · badge · material · ukuran · warna · deskripsi · stok · rating · terjual · aktif"],
              ["Tab: Kategori","id · nama · ikon · urutan"],
              ["Tab: Looks","id · judul · foto_ruangan_url · produk_ids · posisi_label — 6 baris: Ruang Tamu (PRD-015,001,007,017,016), Ruang Kerja (PRD-018,015,017,011,006), Ruang Gamer (PRD-015,017,019,020,004), Kamar Mandi (PRD-021,017,024), Dapur (PRD-018,022,017,024), Teras (PRD-018,023,024,017,004)"],
              ["Tab: Pesanan","id · tanggal · nama · whatsapp · alamat · items_json · kode_promo · total · status"],
            ].map(([t,d])=>(
              <div key={t} className="mt-3 rounded-2xl bg-white/5 px-4 py-3">
                <p className="font-extrabold text-white">{t}</p>
                <p className="mt-1 font-mono text-[12.5px] leading-relaxed text-white/70 [overflow-wrap:anywhere]">{d}</p>
              </div>
            ))}
            <p className="mt-4 text-sm leading-relaxed text-white/70">Baris pertama selalu header. Ubah harga atau set <code className="text-white">aktif = FALSE</code> di Sheet, aplikasi langsung mengikuti — tanpa deploy ulang.</p>
          </div>
        )}
        {tab==="drive" && (
          <div className="p-5 sm:p-7">
            <h2 className="font-display text-2xl font-bold text-white">Folder Google Drive</h2>
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-black/25 p-4 font-mono text-[12.5px] leading-relaxed">{`ruang-assets/
├─ produk/        PRD-001-sofa.webp, PRD-008-dipan.webp, …
├─ ruangan/       look-ruang-tamu.webp, look-kamar.webp, …
├─ banner/        hero-rotan-16x9.webp, clearance.webp
└─ kategori/      ikon-sofa.svg, ikon-kursi.svg, …`}</pre>
            <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-white/75">
              <li>• Nama file diawali <b className="text-white">id produk</b> supaya foto tidak tertukar saat katalog bertambah.</li>
              <li>• Set sharing folder ke <b className="text-white">“Anyone with the link”</b>, lalu simpan URL-nya di kolom <code className="text-white">foto_url</code>.</li>
              <li>• Foto produk WebP lebar ±1000px sudut 3/4; foto hero/banner pakai rasio lebar 16:9 dan wadah UI mengikuti rasio itu supaya tidak terpotong.</li>
            </ul>
          </div>
        )}
        {tab==="supabase" && (
          <div className="p-5 sm:p-7">
            <h2 className="font-display text-2xl font-bold text-white">Jalur pindah ke Supabase</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead><tr className="text-white/50">{["Sekarang (GAS)","Nanti (Supabase)","Catatan"].map(h=><th key={h} className="pb-2 pr-4 font-extrabold">{h}</th>)}</tr></thead>
                <tbody className="[&_td]:border-t [&_td]:border-white/10 [&_td]:py-2.5 [&_td]:pr-4">
                  <tr><td>Tab Produk</td><td className="font-mono text-white">table products</td><td className="text-white/65">Kolom sama persis, harga jadi integer</td></tr>
                  <tr><td>Tab Pesanan</td><td className="font-mono text-white">table orders + order_items</td><td className="text-white/65">items_json dipecah jadi baris</td></tr>
                  <tr><td>Drive /produk</td><td className="font-mono text-white">Storage bucket product-images</td><td className="text-white/65">foto_url tinggal diganti domainnya</td></tr>
                  <tr><td>GET ?action=products</td><td className="font-mono text-white">supabase.from('products').select()</td><td className="text-white/65">Hanya fungsi data layer yang berubah</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">Karena UI hanya mengenal tipe <code className="text-white">Product</code>, migrasi cukup mengganti isi satu fungsi pengambilan data — halaman, keranjang, dan detail tidak disentuh.</p>
          </div>
        )}
      </div>

      <button onClick={onShop} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-6 py-3 font-extrabold text-white">
        Kembali belanja <ArrowRight size={16}/>
      </button>
    </section>
  );
}
