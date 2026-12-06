import React from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL;

const SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const supabase =
  SUPABASE_URL && SUPABASE_KEY
    ? createClient(
        SUPABASE_URL,
        SUPABASE_KEY
      )
    : null;

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85";

// Реальные фотографии конкретных московских мест.
// Источники и лицензии указаны в комментариях; изображения загружаются с Wikimedia Commons.
const demoPhotoByTitle = {
  "Патриаршие пруды": "https://commons.wikimedia.org/wiki/Special:FilePath/Patriarch%20Ponds.jpg?width=1200",
  "Парк Зарядье": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20-%20Zaryadye%20Park.jpg?width=1200",
  "Парк Горького": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20Gorky%20Park%20main%20portal%2008-2016%20img1.jpg?width=1200",
  "Музеон": "https://commons.wikimedia.org/wiki/Special:FilePath/20190516%20Muzeon%20park%2001.jpg?width=1200",
  "Воробьёвы горы": "https://commons.wikimedia.org/wiki/Special:FilePath/View%20Sparrow%20hills.jpg?width=1600",
  "ВДНХ": "https://commons.wikimedia.org/wiki/Special:FilePath/VDNKh%2C%20Moscow.jpg?width=1200",
  "Коломенское": "https://avatars.mds.yandex.net/i?id=ce2f53c4c26b746369004d84efe5844d_l-10918338-images-thumbs&n=13",
  "Царицыно": "https://commons.wikimedia.org/wiki/Special:FilePath/Tsaritsyno.jpg?width=1200",
  "Парк Сокольники": "https://avatars.mds.yandex.net/i?id=4f96acd0ee6524f2196c69c04f781fff_l-6494185-images-thumbs&n=13",
  "Аптекарский огород": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20BotanicalGarden%202612.jpg?width=1200",
  "Александровский сад": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20-%20Alexander%20Garden%20in%20summer.jpg?width=1200",
  "Красная площадь": "https://avatars.mds.yandex.net/i?id=fa54bd76226c27528adb7d5d1482a7e8_l-10113106-images-thumbs&n=13",
  "Сад «Эрмитаж»": "https://avatars.mds.yandex.net/i?id=82467b594302bb1f360eb7d23c8b023f_l-5877286-images-thumbs&n=13",
  "ГУМ": "https://commons.wikimedia.org/wiki/Special:FilePath/GUM%20in%202024%2002.jpg?width=1200",
  "Никольская улица": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20-%202026-2%20-%20Nikolskaya%20Street.jpg?width=1200",
  "Кузнецкий Мост": "https://resize.tripster.ru/YRiflhSs9S-LKFeZ8Olv1tvnVRo=/fit-in/1220x600/filters:no_upscale()/https://cdn.tripster.ru/photos/413208fa-aa74-4ea3-8133-23f6df28d12d.jpg",
  "Крутицкое подворье": "https://commons.wikimedia.org/wiki/Special:FilePath/Krutitsy%20Metochion.jpg?width=1200",
  "Новодевичий монастырь": "https://commons.wikimedia.org/wiki/Special:FilePath/Novodevichy%20convent.jpg?width=1200",
  "Нескучный сад": "https://commons.wikimedia.org/wiki/Special:FilePath/20180528%20Neskuchny%20garden%2001.jpg?width=1200",
  "Крымская набережная": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20-%202025%20-%20Crimean%20embankment%20on%20an%20autumn%20day.jpg?width=1200",
  "Тверской бульвар": "https://commons.wikimedia.org/wiki/Special:FilePath/On%20Tverskoy%20Boulevard%2C%20Moscow%20in%20autumn.JPG?width=1200",
  "Хлебозавод № 9": "https://commons.wikimedia.org/wiki/Special:FilePath/Khlebozavod%209%2020220906%20144237.jpg?width=1200",
  "Даниловский рынок": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%2C%20Danilovsky%20Market%2C%20Sept%202026%2005.jpg?width=1200",
  "Усачёвский рынок": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20Usachevsky%20market%202024-10%201729187419.webp?width=1200",
  "ГЭС-2": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%93%D0%AD%D0%A1-2.jpg?width=1200",
  "Красный Октябрь": "https://commons.wikimedia.org/wiki/Special:FilePath/Buildings%20of%20Red%20October%20confectionery%20on%20Bersenevskaya%20embankment.jpg?width=1200",
  "Новодевичий монастырь": "https://commons.wikimedia.org/wiki/Special:FilePath/Novodevichy%20convent.jpg?width=1200",
  "Нескучный сад": "https://commons.wikimedia.org/wiki/Special:FilePath/20180528%20Neskuchny%20garden%2001.jpg?width=1200",
  "ГЭС-2": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20-%202026%20-%20GES-2.jpg?width=1200",
  "Музей «Гараж»": "https://um.mos.ru/content/iblock/579/DSC_0062.jpg",
  "Московский планетарий": "https://commons.wikimedia.org/wiki/Special:FilePath/20260401%20Moscow%20planetarium.jpg?width=1200",
  "Чистые пруды": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/ЧИСТЫЕ_ПРУДЫ.jpg/1920px-ЧИСТЫЕ_ПРУДЫ.jpg",
  "Большой театр": "https://commons.wikimedia.org/wiki/Special:FilePath/Big%20Theatre%2C%20Moscow.jpg?width=1200",
  "ГУМ": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20-%20GUM%20at%20summer%20morning.jpg?width=1200",
  "Никольская улица": "https://commons.wikimedia.org/wiki/Special:FilePath/2014%20Moscow%20Nikolskaya%20Street.JPG?width=1200",
  "Кузнецкий Мост": "https://commons.wikimedia.org/wiki/Special:FilePath/KuznetskyMostStreetMoscow.jpg?width=1200",
  "Парк Победы": "https://commons.wikimedia.org/wiki/Special:FilePath/6698%20-%20Moscow%20-%20Poklonnaya%20Hill.JPG?width=1200",
  "Измайловский парк": "https://avatars.mds.yandex.net/i?id=ca3d6bb868e5869c3c2f07865cb9395b_l-4577377-images-thumbs&n=13",
  "Екатерининский парк": "https://commons.wikimedia.org/wiki/Special:FilePath/2019-07-27-3211-Moscow-Ekaterininsky-Park.jpg?width=1200",
  "Сад имени Баумана": "https://commons.wikimedia.org/wiki/Special:FilePath/Bauman%20Garden%20%282013-05-01%29%2001.jpg?width=1200",
  "Флакон": "https://commons.wikimedia.org/wiki/Special:FilePath/Flacon%2020250207%20001.jpg?width=1200",
  "Третьяковская галерея": "https://commons.wikimedia.org/wiki/Special:FilePath/State%20Tretyakov%20Gallery%20Moscow.jpg?width=1200",
  "Новая Третьяковка": "https://commons.wikimedia.org/wiki/Special:FilePath/20190516%20New%20Tretyakov%20Gallery.jpg?width=1200",
  "Музей изобразительных искусств имени Пушкина": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%97%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5%20%D0%93%D0%9C%D0%98%D0%98%20%D1%84%D0%B0%D1%81%D0%B0%D0%B4%20%D0%BF%D0%BE%20%D0%9C%D0%B0%D0%BB%20%D0%97%D0%BD%D0%B0%D0%BC%2001.jpg?width=1200",
  "Винзавод": "https://commons.wikimedia.org/wiki/Special:FilePath/%22Paisajes%20humanos%22%2C%20fotograf%C3%ADa%20contempor%C3%A1nea%20Argentina%20en%20Mosc%C3%BA.%20%2818471946413%29.jpg?width=1200",
  "Дом культуры «Стрелка»": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%98%D0%BD%D1%81%D1%82%D0%B8%D1%82%D1%83%D1%82%20%D0%BC%D0%B5%D0%B4%D0%B8%D0%B0%20%D0%B0%D1%80%D1%85%D0%B8%D1%82%D0%B5%D0%BA%D1%82%D1%83%D1%80%D1%8B%20%D0%B4%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD%D0%B0%20%D0%A1%D1%82%D1%80%D0%B5%D0%BB%D0%BA%D0%B0%20%D0%91%D0%B5%D1%80%D1%81%D0%B5%D0%BD%D0%B5%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BD%D0%B0%D0%B1%D0%B5%D1%80%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F.jpg?width=1200",
  "Патриарший мост": "https://commons.wikimedia.org/wiki/Special:FilePath/View%20to%20the%20Patriarchal%20Bridge%20-%20Moscow.jpg?width=1200",
  "Храм Христа Спасителя": "https://commons.wikimedia.org/wiki/Special:FilePath/Cathedral%20of%20Christ%20the%20Saviour%20from%20Bersenevskaya%20Embankment%20%2831144256500%29.jpg?width=1200",
  "Московский зоопарк": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20Zoo%20Entrance.jpg?width=1200",
  "Лужники": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow-Exterior%20of%20Luzhniki%20Stadium%20%281%29.jpg?width=1200",
  "Московский международный деловой центр": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow-City%20skyline.jpg?width=1200",
  "Смотровая площадка PANORAMA360": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0.%20%D0%A1%D0%B8%D1%82%D0%B8.%20%D0%92%D0%B8%D0%B4%20%D1%81%20%D0%91%D0%B0%D1%88%D0%BD%D0%B8%20%D0%9E%D0%9A%D0%9E.jpg?width=1200",
  "Болотная площадь": "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow%20-%202026%20-%20Summer%20view%20of%20Bolotnaya%20Embankment.jpg?width=1200",
  "Парк Фили": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A4%D0%B8%D0%BB%D0%B5%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BD%D0%B0%D0%B1%D0%B5%D1%80%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F.jpg?width=1200",
  "Серебряный бор": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9B%D0%B5%D1%82%D0%BD%D0%B8%D0%B9%20%D0%BF%D0%BE%D0%BB%D0%B4%D0%B5%D0%BD%D1%8C.jpg?width=1200",
  "Музей Москвы": "https://commons.wikimedia.org/wiki/Special:FilePath/Museum%20of%20Moscow%20-%20Proviantskie%20Sklady%20-%20view01.jpg?width=1200",
  "Artplay": "https://commons.wikimedia.org/wiki/Special:FilePath/ArtPlay%20-%20panoramio%20%281%29.jpg?width=1200",
  "Депо на Лесной": "https://kudamoscow.ru/uploads/7d494cdef8e4f9476abc387f49d92a34.jpg",
  "White Rabbit": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/aa/38/47/caption.jpg?h=1100&s=1&w=1100",
  "Selfie": "https://avatars.mds.yandex.net/i?id=43e5a5865a63890bc421ead0a919b1a1_l-12679713-images-thumbs&n=13",
  "City Space Bar": "https://www.restoran.ru/upload/iblock/3da/city_space_bar_2_2e1c.jpg",
  "Сахалин": "https://www.restoran.ru/upload/resize_cache/iblock/19c/zkpw7azk1i343dbghal2lua0h32tzy15/1252_600_2/zal2_002c59.jpg",
  "Ruski": "https://avatars.mds.yandex.net/i?id=b69ee88c39086c9127d0035e95c9482b_l-10115282-images-thumbs&n=13",
  "Северяне": "https://cdn.the-village.ru/the-village.ru/post_image-image/rm5FLrLwD-wqnDlYcmIoyQ-wide.jpg",
  "Mitzva Bar": "https://cdn.the-village.ru/the-village.ru/post_image-image/gqmBzjbEwcQQFmfDK6wEFg-wide.jpg",
  "Delicatessen": "https://avatars.mds.yandex.net/i?id=9fd32e53b91ea7cc7f8f86ef72de9310_l-4570234-images-thumbs&n=13",
  "Белуга": "https://s0.rbk.ru/v6_top_pics/media/img/1/60/347785887351601.jpeg",
  "Sixty": "https://www.mcity.ru/images/rest/six3.jpg",
  "O2 Restaurant": "https://avatars.mds.yandex.net/i?id=aa17c1395d8b2f3a294d0880ebd66b49_l-4571389-images-thumbs&n=13",
  "Sempre": "https://avatars.mds.yandex.net/i?id=7f3524bc44518aeb3776adcdea452f7b_l-10961631-images-thumbs&n=13",
  "Savoy": "https://www.restoran.ru/upload/editor/ec1/screenshot_2de4.jpg",
  "Кафе Пушкинъ": "https://static.wixstatic.com/media/3506f9_4672e1c827a94156b44d352defbc407b~mv2.jpg/v1/fill/w_980%2Ch_653%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/3506f9_4672e1c827a94156b44d352defbc407b~mv2.jpg",
  "Карлсон": "https://avatars.mds.yandex.net/get-altay/215317/2a00000188f485d295919fc8c9d8f6a99ca2/orig",
};

// Фотографии, выбранные пользователем. Подбираем их и для карточек из базы Supabase.
const userPhotoAliases = {
  арбат: "https://avatars.mds.yandex.net/get-vertis-journal/4469561/download_6.jpg_1735076682170/1098x1098",
  старыйарбат: "https://avatars.mds.yandex.net/get-vertis-journal/4469561/download_6.jpg_1735076682170/1098x1098",
  смотроваяплощадкамосквасити: "https://avatars.mds.yandex.net/i?id=264f4b71a43c56bcb2e1c6685a5e283e_l-4374294-images-thumbs&n=13",
  москвасити: "https://avatars.mds.yandex.net/i?id=264f4b71a43c56bcb2e1c6685a5e283e_l-4374294-images-thumbs&n=13",
  panorama360: "https://avatars.mds.yandex.net/i?id=264f4b71a43c56bcb2e1c6685a5e283e_l-4374294-images-thumbs&n=13",
  паркраспресня: "https://mk.mrgcdn.ru/588a233692c8adac794255381f3a372f.jpeg",
  краснаяпресня: "https://mk.mrgcdn.ru/588a233692c8adac794255381f3a372f.jpeg",
  коломенское: "https://avatars.mds.yandex.net/i?id=ce2f53c4c26b746369004d84efe5844d_l-10918338-images-thumbs&n=13",
  садэрмитаж: "https://avatars.mds.yandex.net/i?id=82467b594302bb1f360eb7d23c8b023f_l-5877286-images-thumbs&n=13",
  сокольники: "https://avatars.mds.yandex.net/i?id=4f96acd0ee6524f2196c69c04f781fff_l-6494185-images-thumbs&n=13",
  краснаяплощадь: "https://avatars.mds.yandex.net/i?id=fa54bd76226c27528adb7d5d1482a7e8_l-10113106-images-thumbs&n=13",
  кузнецкиймост: "https://resize.tripster.ru/YRiflhSs9S-LKFeZ8Olv1tvnVRo=/fit-in/1220x600/filters:no_upscale()/https://cdn.tripster.ru/photos/413208fa-aa74-4ea3-8133-23f6df28d12d.jpg",
  чистыепруды: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/ЧИСТЫЕ_ПРУДЫ.jpg/1920px-ЧИСТЫЕ_ПРУДЫ.jpg",
  музейгараж: "https://um.mos.ru/content/iblock/579/DSC_0062.jpg",
  депоналесной: "https://kudamoscow.ru/uploads/7d494cdef8e4f9476abc387f49d92a34.jpg",
  измайловскийсад: "https://avatars.mds.yandex.net/i?id=c87093148b98fee8991a7c4f00f675b4_l-5292616-images-thumbs&n=13"
};

const getUserPhoto = (title) => {
  const normalized = String(title || "")
    .toLocaleLowerCase("ru")
    .replace(/ё/g, "е")
    .replace(/[^а-яa-z0-9]/g, "");
  if (userPhotoAliases[normalized]) return userPhotoAliases[normalized];
  if (normalized.includes("смотроваяплощадкамосквасити") || normalized.includes("panorama360")) return userPhotoAliases.panorama360;
  if (normalized.includes("краснаяпресня")) return userPhotoAliases.краснаяпресня;
  return null;
};

// Временные изображения для остальных мест: будут заменяться по мере подбора
// проверенных фотографий именно этих локаций.
const remainingDemoPhotos = [
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85"
];

// Attribution / license pages:
// Patriarch Ponds.jpg — https://commons.wikimedia.org/wiki/File:Patriarch_Ponds.jpg
// Moscow - Zaryadye Park.jpg — https://commons.wikimedia.org/wiki/File:Moscow_-_Zaryadye_Park.jpg (CC BY 4.0)
// VDNKh, Moscow.jpg — https://commons.wikimedia.org/wiki/File:VDNKh,_Moscow.jpg (CC BY 2.0)
// Tsaritsyno.jpg — https://commons.wikimedia.org/wiki/File:Tsaritsyno.jpg
// View Sparrow hills.jpg — https://commons.wikimedia.org/wiki/File:View_Sparrow_hills.jpg (CC BY-SA 4.0)
// Kolomenskoe — https://commons.wikimedia.org/wiki/File:Moscow_-_6-2026_-_in_Kolomenskoe_Park.jpg (CC BY 4.0)
// Alexander Garden — https://commons.wikimedia.org/wiki/File:Moscow_-_Alexander_Garden_in_summer.jpg (CC BY 4.0)
// Red Square — https://commons.wikimedia.org/wiki/File:Moscow%27s_Red_Square,_Moscow,_Russia.jpg
// Other file pages are available by searching the exact file title on Wikimedia Commons.

const demoLocations = [
  ["Патриаршие пруды", "Тихие улочки, отражения старых фасадов в воде и ощущение маленького европейского города в центре Москвы.", "🌿", ["прогулка", "свидание", "вода"], ["Романтика", "Спокойствие", "Прогулка"], "Патриаршие пруды, Москва", 55.7653, 37.5927, 4.8],
  ["Парк Зарядье", "Современный парк с панорамами на Кремль, парящим мостом и красивым вечерним светом.", "🌆", ["панорама", "закат", "архитектура"], ["Вдохновение", "Эстетика", "Прогулка"], "Парк Зарядье, Москва", 55.7517, 37.6285, 4.9],
  ["Парк Горького", "Большое городское пространство для долгих прогулок, встреч у воды и неспешных выходных.", "🌳", ["парк", "вода", "прогулка"], ["Спокойствие", "Приключение", "Прогулка"], "Парк Горького, Москва", 55.7298, 37.6012, 4.9],
  ["Музеон", "Скульптуры под открытым небом, зелёные дорожки и уютные места, где можно просто замедлиться.", "🗿", ["искусство", "парк", "фото"], ["Вдохновение", "Эстетика", "Спокойствие"], "Парк искусств Музеон, Москва", 55.7350, 37.6030, 4.7],
  ["Воробьёвы горы", "Одна из самых красивых панорам города: Москва-река, высотки и просторный горизонт.", "🌄", ["вид", "панорама", "закат"], ["Вдохновение", "Романтика", "Приключение"], "Смотровая площадка Воробьёвы горы, Москва", 55.7103, 37.5427, 4.9],
  ["ВДНХ", "Монументальные павильоны, фонтаны и длинные аллеи — место, где прогулка легко превращается в целое приключение.", "✨", ["архитектура", "фонтаны", "прогулка"], ["Эстетика", "Приключение", "Вдохновение"], "ВДНХ, Москва", 55.8297, 37.6331, 4.9],
  ["Коломенское", "Старинные церкви, яблоневые сады и виды на Москву-реку создают ощущение поездки за город.", "🍎", ["история", "сад", "река"], ["Спокойствие", "Романтика", "Прогулка"], "Музей-заповедник Коломенское, Москва", 55.6677, 37.6697, 4.8],
  ["Царицыно", "Дворцовый ансамбль, мосты и пруды — особенно атмосферно здесь в золотой час.", "🏰", ["дворец", "пруды", "архитектура"], ["Романтика", "Эстетика", "Прогулка"], "Музей-заповедник Царицыно, Москва", 55.6178, 37.6839, 4.9],
  ["Парк Сокольники", "Лесные дорожки, тенистые аллеи и ощущение настоящего отдыха, хотя ты всё ещё в городе.", "🌲", ["лес", "природа", "пикник"], ["Спокойствие", "Приключение", "Прогулка"], "Парк Сокольники, Москва", 55.7947, 37.6728, 4.7],
  ["Сад «Эрмитаж»", "Небольшой зелёный сад в центре — для свидания, кофе на ходу и паузы между делами.", "🌷", ["сад", "центр", "свидание"], ["Романтика", "Спокойствие", "Прогулка"], "Сад Эрмитаж, Москва", 55.7600, 37.6200, 4.7],
  ["Аптекарский огород", "Ботанические коллекции, оранжереи и цветущие уголки, в которых легко забыть о городской суете.", "🌺", ["цветы", "ботаника", "фото"], ["Эстетика", "Спокойствие", "Вдохновение"], "Проспект Мира, 26с1, Москва", 55.7796, 37.6200, 4.8],
  ["Александровский сад", "Аллеи у стен Кремля, цветники и торжественная атмосфера самого сердца столицы.", "🌼", ["центр", "история", "цветы"], ["Прогулка", "Эстетика", "Вдохновение"], "Александровский сад, Москва", 55.7525, 37.6131, 4.8],
  ["Красная площадь", "Главная площадь страны и один из самых узнаваемых городских видов — особенно красива ранним утром.", "❤️", ["архитектура", "история", "центр"], ["Вдохновение", "Эстетика", "Прогулка"], "Красная площадь, Москва", 55.7539, 37.6208, 4.9],
  ["ГУМ", "Исторические галереи, стеклянная крыша и знаменитый фонтан — красиво в любую погоду.", "🛍️", ["архитектура", "интерьер", "центр"], ["Эстетика", "Вдохновение", "Прогулка"], "ГУМ, Красная площадь, Москва", 55.7547, 37.6216, 4.8],
  ["Никольская улица", "Пешеходная улица с нарядными фасадами, огнями и множеством деталей для городских фотографий.", "💡", ["улица", "огни", "фото"], ["Эстетика", "Романтика", "Прогулка"], "Никольская улица, Москва", 55.7560, 37.6230, 4.7],
  ["Кузнецкий Мост", "Историческая улица с галереями, витринами и красивой городской архитектурой.", "🏙️", ["архитектура", "витрины", "центр"], ["Эстетика", "Вдохновение", "Прогулка"], "Улица Кузнецкий Мост, Москва", 55.7615, 37.6230, 4.7],
  ["Чистые пруды", "Бульвар, вода и скамейки — классический маршрут для разговоров и прогулок без спешки.", "🦢", ["пруд", "бульвар", "свидание"], ["Романтика", "Спокойствие", "Прогулка"], "Чистопрудный бульвар, Москва", 55.7651, 37.6385, 4.8],
  ["Тверской бульвар", "Старинные особняки, деревья и уютные повороты одного из самых приятных центральных маршрутов.", "🍂", ["бульвар", "архитектура", "прогулка"], ["Спокойствие", "Романтика", "Прогулка"], "Тверской бульвар, Москва", 55.7600, 37.6200, 4.7],
  ["Крутицкое подворье", "Тихий исторический уголок с узорчатыми переходами и атмосферой старой Москвы.", "⛪", ["история", "архитектура", "тихо"], ["Эстетика", "Вдохновение", "Спокойствие"], "Крутицкая улица, 11, Москва", 55.7600, 37.6200, 4.8],
  ["Новодевичий монастырь", "Белые стены, башни и пруд рядом — спокойный маршрут с красивыми видами и историей.", "🕊️", ["история", "пруд", "архитектура"], ["Спокойствие", "Эстетика", "Прогулка"], "Новодевичий монастырь, Москва", 55.7268, 37.5575, 4.9],
  ["Нескучный сад", "Тенистые дорожки, старые деревья и укромные места для долгой прогулки вдоль реки.", "🌳", ["сад", "река", "природа"], ["Спокойствие", "Романтика", "Прогулка"], "Нескучный сад, Москва", 55.7186, 37.5920, 4.8],
  ["Крымская набережная", "Широкая набережная с арт-объектами, видом на реку и пространством для прогулок.", "🚲", ["набережная", "река", "велосипед"], ["Приключение", "Прогулка", "Вдохновение"], "Крымская набережная, Москва", 55.7357, 37.6034, 4.8],
  ["Музей «Гараж»", "Современное искусство, необычные выставки и архитектура, которая сама становится частью впечатления.", "🎨", ["музей", "искусство", "дизайн"], ["Вдохновение", "Эстетика", "Приключение"], "Парк Горького, 9с32, Москва", 55.7290, 37.6018, 4.7],
  ["Третьяковская галерея", "Место для встречи с искусством и красивыми образами, которые хочется обсуждать после посещения.", "🖼️", ["искусство", "музей", "культура"], ["Вдохновение", "Эстетика", "Спокойствие"], "Лаврушинский переулок, 10, Москва", 55.7415, 37.6208, 4.9],
  ["Новая Третьяковка", "Большое пространство искусства XX–XXI веков и прогулочная зона у Парка Горького.", "🧡", ["современное искусство", "музей", "дизайн"], ["Вдохновение", "Эстетика", "Приключение"], "Крымский Вал, 10, Москва", 55.7352, 37.6050, 4.8],
  ["Музей изобразительных искусств имени Пушкина", "Классическое искусство, величественные залы и возможность устроить себе культурный день.", "🏛️", ["музей", "искусство", "история"], ["Эстетика", "Вдохновение", "Спокойствие"], "Волхонка, 12, Москва", 55.7472, 37.6050, 4.8],
  ["Музей Москвы", "Городские истории, выставки и неожиданные детали, помогающие взглянуть на столицу иначе.", "📚", ["история", "выставка", "город"], ["Вдохновение", "Эстетика", "Приключение"], "Зубовский бульвар, 2, Москва", 55.7350, 37.6200, 4.6],
  ["Винзавод", "Галереи, современное искусство, дворики и творческая атмосфера бывшей промышленной территории.", "🧩", ["арт", "галереи", "творчество"], ["Вдохновение", "Эстетика", "Приключение"], "4-й Сыромятнический переулок, 1/8с6, Москва", 55.7600, 37.6200, 4.7],
  ["Artplay", "Дизайн-центры, шоурумы и необычные пространства для тех, кто любит рассматривать детали.", "💡", ["дизайн", "архитектура", "арт"], ["Эстетика", "Вдохновение", "Приключение"], "Нижняя Сыромятническая, 10, Москва", 55.7600, 37.6200, 4.6],
  ["Флакон", "Креативный квартал с независимыми проектами, магазинами и местами для встреч.", "🎧", ["креатив", "дворик", "встреча"], ["Приключение", "Вдохновение", "Эстетика"], "Большая Новодмитровская, 36, Москва", 55.8050, 37.5815, 4.6],
  ["Хлебозавод № 9", "Переосмысленная промышленная архитектура, кофейни и городская среда для неспешного дня.", "🥐", ["кофе", "архитектура", "дворик"], ["Эстетика", "Прогулка", "Вдохновение"], "Хлебозавод № 9, Москва", 55.8055, 37.5810, 4.7],
  ["Депо на Лесной", "Фудмолл в историческом трамвайном депо — удобно для встречи, когда у всех разные вкусы.", "🍜", ["еда", "встреча", "город"], ["Приключение", "Прогулка", "Эстетика"], "Улица Лесная, 20с3, Москва", 55.7817, 37.5964, 4.6],
  ["Даниловский рынок", "Яркие прилавки, запах свежей еды и множество вариантов для гастрономического путешествия.", "🍋", ["рынок", "еда", "встреча"], ["Приключение", "Эстетика", "Прогулка"], "Улица Мытная, 74, Москва", 55.7108, 37.6225, 4.7],
  ["Усачёвский рынок", "Уютный гастрономический рынок, где можно собрать идеальный обед или встретиться с друзьями.", "🍓", ["еда", "рынок", "друзья"], ["Прогулка", "Приключение", "Романтика"], "Усачёвский рынок, Москва", 55.7600, 37.6200, 4.7],
  ["ГЭС-2", "Современное культурное пространство с выразительной архитектурой, выставками и открытыми общественными зонами.", "🔵", ["архитектура", "искусство", "пространство"], ["Эстетика", "Вдохновение", "Приключение"], "Болотная набережная, 15, Москва", 55.7445, 37.6128, 4.8],
  ["Дом культуры «Стрелка»", "Терраса и виды на реку в одном из самых узнаваемых городских пространств для встреч.", "🌇", ["терраса", "вид", "встреча"], ["Романтика", "Эстетика", "Прогулка"], "Берсеневская набережная, 14с5, Москва", 55.7442, 37.6120, 4.7],
  ["Красный Октябрь", "Островная территория с историческими корпусами, галереями и атмосферой вечернего города.", "🍷", ["архитектура", "вечер", "галереи"], ["Романтика", "Эстетика", "Прогулка"], "Берсеневская набережная, Москва", 55.7425, 37.6124, 4.7],
  ["Патриарший мост", "Открыточная панорама на храм, Кремль и Москву-реку — особенно красиво на закате.", "🌉", ["мост", "панорама", "закат"], ["Романтика", "Эстетика", "Прогулка"], "Патриарший мост, Москва", 55.7448, 37.6058, 4.9],
  ["Храм Христа Спасителя", "Монументальная архитектура и просторная площадь с видами на центр столицы.", "🤍", ["архитектура", "история", "центр"], ["Вдохновение", "Эстетика", "Спокойствие"], "Улица Волхонка, 15, Москва", 55.7447, 37.6055, 4.8],
  ["Большой театр", "Исторический фасад, площадь перед театром и особенное ощущение праздничного центра.", "🎭", ["театр", "архитектура", "культура"], ["Романтика", "Эстетика", "Вдохновение"], "Театральная площадь, 1, Москва", 55.7601, 37.6186, 4.9],
  ["Московский планетарий", "Космические программы и необычный формат свидания или познавательного выхода.", "🪐", ["космос", "наука", "свидание"], ["Приключение", "Вдохновение", "Романтика"], "Садовая-Кудринская, 5с1, Москва", 55.7612, 37.5838, 4.7],
  ["Московский зоопарк", "Зелёные аллеи и возможность устроить насыщенную прогулку на несколько часов.", "🦒", ["животные", "прогулка", "семья"], ["Приключение", "Прогулка", "Вдохновение"], "Большая Грузинская, 1, Москва", 55.7625, 37.5778, 4.6],
  ["Лужники", "Большое спортивное пространство с набережной, видами и маршрутами для активного отдыха.", "🏃", ["спорт", "набережная", "активность"], ["Приключение", "Прогулка", "Вдохновение"], "Олимпийский комплекс Лужники, Москва", 55.7158, 37.5537, 4.8],
  ["Парк Победы", "Широкие перспективы, фонтаны и мемориальная архитектура на Поклонной горе.", "🕊️", ["парк", "фонтаны", "история"], ["Спокойствие", "Прогулка", "Вдохновение"], "Парк Победы, Москва", 55.7315, 37.5075, 4.8],
  ["Измайловский парк", "Большой лесопарк с прудами и длинными маршрутами для тех, кому хочется сменить обстановку.", "🍃", ["лес", "пруд", "природа"], ["Спокойствие", "Приключение", "Прогулка"], "Измайловский парк, Москва", 55.7895, 37.7695, 4.7],
  ["Екатерининский парк", "Небольшой парк с прудом и спокойными дорожками недалеко от центра.", "🦆", ["пруд", "парк", "тихо"], ["Спокойствие", "Романтика", "Прогулка"], "Екатерининский парк, Москва", 55.7815, 37.6200, 4.6],
  ["Сад имени Баумана", "Компактный городской сад с уютными дорожками и площадками для небольших событий.", "🌱", ["сад", "центр", "отдых"], ["Спокойствие", "Прогулка", "Романтика"], "Старая Басманная, 15, Москва", 55.7600, 37.6200, 4.6],
  ["Московский международный деловой центр", "Контраст стеклянных небоскрёбов и городской реки — место для впечатляющих кадров.", "🏙️", ["небоскрёбы", "архитектура", "вид"], ["Эстетика", "Вдохновение", "Приключение"], "Москва-Сити, Москва", 55.7490, 37.5370, 4.8],
  ["Смотровая площадка PANORAMA360", "Вид на город с высоты небоскрёба — впечатляющий вариант для особенного дня.", "🔭", ["панорама", "высота", "вид"], ["Приключение", "Романтика", "Эстетика"], "Пресненская набережная, 12, Москва", 55.7497, 37.5372, 4.7],
  ["Болотная площадь", "Открытое городское пространство рядом с набережной, мостами и культурными площадками.", "⛲", ["площадь", "набережная", "центр"], ["Прогулка", "Эстетика", "Спокойствие"], "Болотная площадь, Москва", 55.7440, 37.6125, 4.7],
  ["Парк Фили", "Лесные маршруты вдоль Москвы-реки и тихие места, где можно провести целый день на природе.", "🌲", ["лес", "река", "пикник"], ["Спокойствие", "Приключение", "Прогулка"], "Парк Фили, Москва", 55.7470, 37.4770, 4.7],
  ["Серебряный бор", "Сосновый лес, пляжи и вода — почти курортное настроение внутри города.", "🏖️", ["пляж", "лес", "вода"], ["Приключение", "Спокойствие", "Прогулка"], "Серебряный бор, Москва", 55.7780, 37.4120, 4.8],
  ["White Rabbit","Панорамный ресторан под стеклянным куполом: огни центра, необычная подача и ощущение особенного вечера.","🐇",["панорама","авторская кухня","свидание"],["Романтика","Эстетика","Вдохновение"],"Смоленская площадь, 3, Москва, Россия",55.7475,37.5825,4.2],
  ["Selfie","Светлый современный ресторан с открытой кухней и авторским меню из сезонных российских продуктов.","🍽️",["авторская кухня","дизайн","ужин"],["Эстетика","Вдохновение","Романтика"],"Новинский бульвар, 31, Москва, Россия",55.7505,37.5804,4.3],
  ["City Space Bar","Коктейльный бар на 34-м этаже с круговой панорамой Москвы — особенно красиво на закате и после наступления темноты.","🌃",["коктейли","панорама","вечер"],["Романтика","Эстетика","Приключение"],"Космодамианская набережная, 52с6, Москва, Россия",55.7318,37.6403,4.3],
  ["Сахалин","Панорамный ресторан морепродуктов с большим аквариумом-витриной и видом на город с высоты.","🦞",["морепродукты","панорама","ужин"],["Эстетика","Романтика","Вдохновение"],"Смоленская улица, 8, Москва, Россия",55.7478,37.5829,4],
  ["Ruski","Ресторан русской кухни высоко над городом: панорамные окна, выразительный интерьер и впечатляющий вид на небоскрёбы.","🏙️",["русская кухня","панорама","высота"],["Эстетика","Вдохновение","Романтика"],"1-й Красногвардейский проезд, 21с2, Москва, Россия",55.749,37.5394,4],
  ["Северяне","Ресторан с приглушённым светом, фактурными стенами и кухней на живом огне — для долгого атмосферного ужина.","🔥",["авторская кухня","живой огонь","ужин"],["Романтика","Эстетика","Вдохновение"],"Большая Никитская улица, 12с1, Москва, Россия",55.7565,37.6044,4.2],
  ["Mitzva Bar","Камерный коктейльный бар с мистическими деталями, необычным интерьером и напитками, которые бармен подбирает под твой вкус.","🍸",["коктейли","необычный интерьер","бар"],["Приключение","Эстетика","Романтика"],"Пятницкая улица, 3/4с1, Москва, Россия",55.7417,37.6295,4.6],
  ["Delicatessen","Небольшой гастробар со скрытым входом, тёплым светом, деревянной барной стойкой и коктейлями от барменов.","🥃",["коктейли","гастробар","бар"],["Приключение","Спокойствие","Эстетика"],"Садовая-Каретная улица, 20с2, Москва, Россия",55.7707,37.6078,4.4],
  ["Белуга","Элегантный ресторан с классическим интерьером, хрустальными люстрами и видом на исторический центр Москвы.","✨",["русская кухня","исторический центр","ужин"],["Эстетика","Романтика","Вдохновение"],"Моховая улица, 15/1с1, Москва, Россия",55.7576,37.6154,4.4],
  ["Sixty","Ресторан на 62-м этаже башни «Федерация» с панорамными окнами и ярким городским видом.","🌆",["панорама","Москва-Сити","высота"],["Романтика","Эстетика","Приключение"],"Пресненская набережная, 12, Москва, Россия",55.7498,37.5396,3.8],
  ["O2 Restaurant","Ресторан и бар на крыше с террасой и открыточным видом на Кремль и Красную площадь.","🥂",["крыша","терраса","панорама"],["Романтика","Эстетика","Вдохновение"],"Тверская улица, 3, Москва, Россия",55.7595,37.6135,4.1],
  ["Sempre","Зелёный ресторан-оранжерея с живыми растениями, натуральными материалами и уютными столиками.","🌿",["растения","уют","европейская кухня"],["Спокойствие","Романтика","Эстетика"],"Большая Дмитровка, 22, Москва, Россия",55.7644,37.6152,3.6],
  ["Savoy","Исторический ресторан в стиле рококо с мраморным фонтаном, зеркалами и расписными потолками.","🏛️",["исторический интерьер","русская кухня","центр"],["Эстетика","Романтика","Вдохновение"],"Улица Рождественка, 3/6с1, Москва, Россия",55.7623,37.6246,null],
  ["Кафе Пушкинъ","Ресторан в особняке XIX века: библиотечные залы, старинная мебель и атмосфера литературной Москвы.","📚",["история","русская кухня","красивый интерьер"],["Эстетика","Романтика","Вдохновение"],"Тверской бульвар, 26А, Москва, Россия",55.7651,37.6007,null],
  ["Карлсон","Ресторан на крыше с открытой террасой и видом на исторический центр — место для неспешного обеда или красивого вечера.","☀️",["терраса","вид на город","европейская кухня"],["Романтика","Эстетика","Спокойствие"],"Овчинниковская набережная, 20с1, Москва, Россия",55.7424,37.6294,4.4],
].map((place, index) => ({
  id: `demo-${index + 1}`,
  title: place[0],
  description: place[1],
  image: demoPhotoByTitle[place[0]] || remainingDemoPhotos[index % remainingDemoPhotos.length],
  rating: place[8],
  emoji: place[2],
  tags: place[3],
  moods: place[4],
  address: place[5],
  latitude: place[6],
  longitude: place[7]
}));

const MOOD_OPTIONS = [
  "Романтика",
  "Спокойствие",
  "Вдохновение",
  "Приключение",
  "Эстетика",
  "Прогулка",
];

function getUserId() {
  const telegramId =
    window.Telegram?.WebApp?.initDataUnsafe?.user?.id;

  if (telegramId) {
    return String(telegramId);
  }

  // Резервный отдельный ID для открытия приложения вне Telegram.
  let browserUserId = localStorage.getItem("v-kadre-browser-user-id");
  if (!browserUserId) {
    browserUserId =
      "browser-" +
      Date.now().toString(36) +
      "-" +
      Math.random().toString(36).slice(2);
    localStorage.setItem("v-kadre-browser-user-id", browserUserId);
  }

  return browserUserId;
}

function getProfileStorageKey() {
  return `v-kadre-profile-${getUserId()}`;
}

const styles = `
  * {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    margin: 0;
    padding: 0;
    min-height: 100%;
  }

  body {
    background: #f5f3ef;
    color: #202020;
    font-family:
      Inter,
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      sans-serif;
  }

  button,
  input,
  textarea {
    font: inherit;
  }

  button {
    -webkit-tap-highlight-color: transparent;
  }

  .app {
    min-height: 100vh;
    padding-bottom: 100px;
  }

  .header {
    position: sticky;
    top: 0;
    z-index: 20;

    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 15px 16px;

    background: rgba(245,243,239,.95);
    backdrop-filter: blur(16px);

    border-bottom:
      1px solid rgba(0,0,0,.05);
  }

  .logo {
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -.8px;
  }

  .caption {
    margin-top: 2px;
    color: #8c877f;
    font-size: 11px;
  }

  .avatar {
    width: 42px;
    height: 42px;

    border: 0;
    border-radius: 50%;

    background: #d8cec1;
    color: #202020;

    font-weight: 800;
    cursor: pointer;
  }

  .content {
    width: min(760px,100%);
    margin: 0 auto;
    padding: 18px 16px;
  }

  .hero {
    min-height: 290px;

    padding: 26px;

    display: flex;
    flex-direction: column;
    justify-content: flex-end;

    border-radius: 28px;
    overflow: hidden;

    background:
      linear-gradient(
        135deg,
        #d4c4b1,
        #eee5da 52%,
        #cbd5cd
      );
  }

  .eyebrow {
    color: #857d73;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.7px;
    text-transform: uppercase;
  }

  .hero h1 {
    margin: 12px 0;

    font-size:
      clamp(44px,11vw,74px);

    line-height: .88;
    letter-spacing: -4px;
  }

  .hero h1 em {
    font-family: Georgia, serif;
    font-weight: 400;
  }

  .hero p {
    max-width: 420px;

    margin: 0;

    color: #5f5951;
    line-height: 1.5;
  }

  .sectionTitle {
    margin: 28px 0 14px;

    font-size: 25px;
    letter-spacing: -.9px;
  }

  .searchBox {
    position: relative;
    margin-bottom: 10px;
  }

  .searchInput {
    width: 100%;
    min-height: 50px;

    padding:
      0 48px 0 17px;

    border: 0;
    outline: none;

    border-radius: 17px;

    background: #fff;

    box-shadow:
      0 8px 25px
      rgba(0,0,0,.05);
  }

  .searchIcon {
    position: absolute;

    right: 16px;
    top: 50%;

    transform: translateY(-50%);

    color: #8e877f;
    font-size: 20px;

    pointer-events: none;
  }

  .filters {
    display: flex;
    gap: 8px;

    overflow-x: auto;

    padding:
      2px 1px 8px;

    scrollbar-width: none;
  }

  .filters::-webkit-scrollbar {
    display: none;
  }

  .filterButton {
    flex-shrink: 0;

    min-height: 36px;

    padding:
      0 14px;

    border-radius: 999px;

    background: #fff;
    color: #817a72;

    font-size: 11px;
    font-weight: 700;

    cursor: pointer;
  }

  .filterButton.active {
    background: #202020;
    color: #fff;
  }

  .moodSection {
    margin: 24px 0 18px;
  }

  .moodHeading {
    margin: 0 0 5px;
    font-size: 22px;
    letter-spacing: -.6px;
  }

  .moodHint {
    margin: 0 0 12px;
    color: #8c857d;
    font-size: 12px;
  }

  .moodChoices {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding: 2px 1px 8px;
    scrollbar-width: none;
  }

  .moodChoices::-webkit-scrollbar { display: none; }

  .moodButton {
    flex-shrink: 0;
    min-height: 38px;
    padding: 0 14px;
    border: 1px solid #e8e2d9;
    border-radius: 999px;
    background: #fff;
    color: #716a62;
    font-size: 12px;
    cursor: pointer;
  }

  .moodButton.active {
    border-color: #202020;
    background: #202020;
    color: #fff;
  }

  .viewSwitch {
    display: flex;
    gap: 6px;
    padding: 5px;
    margin: 8px 0 12px;
    border-radius: 15px;
    background: #ebe7e0;
  }

  .viewSwitch button {
    flex: 1;
    min-height: 38px;
    border: 0;
    border-radius: 11px;
    background: transparent;
    color: #777067;
    font-weight: 700;
    cursor: pointer;
  }

  .viewSwitch button.active {
    background: #fff;
    color: #202020;
    box-shadow: 0 2px 8px rgba(0,0,0,.06);
  }

  .mapCanvas {
    width: 100%;
    height: min(62vh, 520px);
    min-height: 340px;
    overflow: hidden;
    border-radius: 22px;
    background: #e8e4dc;
    z-index: 1;
  }

  .mapEmpty {
    padding: 28px 20px;
    border-radius: 18px;
    background: #fff;
    color: #817a72;
    text-align: center;
    font-size: 13px;
    line-height: 1.5;
  }

  .resultInfo {
    margin:
      6px 2px 14px;

    color: #8c857d;
    font-size: 11px;
  }

  .loading {
    padding: 40px 10px;

    text-align: center;

    color: #8b847c;
  }

  .empty {
    padding: 40px 20px;

    text-align: center;

    color: #817a72;

    background: #fff;

    border-radius: 22px;
  }

  .grid {
    display: grid;

    grid-template-columns:
      repeat(
        auto-fit,
        minmax(250px,1fr)
      );

    gap: 14px;
  }

  .card {
    overflow: hidden;

    background: #fff;

    border-radius: 23px;

    box-shadow:
      0 10px 30px
      rgba(0,0,0,.05);
  }

  .imageWrap {
    position: relative;
  }

  .cardImage {
    display: block;

    width: 100%;
    height: 220px;

    object-fit: cover;
  }

  .rating {
    position: absolute;

    right: 12px;
    bottom: 12px;

    padding:
      7px 9px;

    border-radius: 999px;

    background:
      rgba(255,255,255,.94);

    font-size: 11px;
    font-weight: 800;
  }

  .likeButton {
    position: absolute;

    left: 12px;
    top: 12px;

    width: 42px;
    height: 42px;

    border-radius: 50%;

    background:
      rgba(255,255,255,.94);

    box-shadow:
      0 5px 18px
      rgba(0,0,0,.12);

    font-size: 21px;

    cursor: pointer;
  }

  .likeButton.liked {
    color: #e54848;
  }

  .cardBody {
    padding: 15px;
  }

  .cardTop {
    display: flex;
    align-items: center;
    justify-content: space-between;

    margin-bottom: 8px;
  }

  .emoji {
    font-size: 20px;
  }

  .tag {
    padding:
      6px 9px;

    border-radius: 999px;

    background: #f0ece6;

    color: #777067;

    font-size: 10px;
  }

  .card h3 {
    margin:
      0 0 7px;

    font-size: 20px;

    letter-spacing: -.5px;
  }

  .card p {
    margin:
      0 0 12px;

    color: #777169;

    font-size: 13px;

    line-height: 1.45;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;

    gap: 6px;

    margin-bottom: 14px;
  }

  .tags span {
    color: #8b837a;
    font-size: 10px;
  }

  .cardActions {
    display: flex;
    gap: 8px;
  }

  .openButton {
    flex: 1;

    min-height: 43px;

    border-radius: 13px;

    background: #202020;
    color: #fff;

    font-weight: 700;

    cursor: pointer;
  }

  .smallLike {
    width: 48px;

    min-height: 43px;

    border-radius: 13px;

    background: #f0ece6;

    color: #777169;

    font-size: 20px;

    cursor: pointer;
  }

  .smallLike.liked {
    color: #e54848;
    background: #fae8e8;
  }

  .profile {
    padding:
      20px 0;
  }

  .profileCard {
    padding: 26px;

    background: #fff;

    border-radius: 26px;

    text-align: center;
  }

  .profileAvatar {
    width: 90px;
    height: 90px;

    margin:
      0 auto 15px;

    display: grid;
    place-items: center;

    overflow: hidden;
    border-radius: 50%;

    background: #d8cec1;

    font-size: 30px;
    font-weight: 800;
  }

  .profileAvatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .profileCard h1 {
    margin:
      0 0 5px;

    font-size: 28px;
  }

  .profileUsername {
    margin:
      0 0 8px;

    color: #8c857d;
    font-size: 13px;
  }

  .profileBio {
    margin:
      0 0 20px;

    color: #6f6961;
    line-height: 1.45;
  }

  .profileStats {
    display: grid;

    grid-template-columns:
      repeat(3,1fr);

    gap: 8px;
  }

  .stat {
    padding: 14px 6px;

    border-radius: 17px;

    background: #f5f3ef;
  }

  .stat strong,
  .stat span {
    display: block;
  }

  .stat strong {
    font-size: 21px;
  }

  .stat span {
    margin-top: 4px;

    color: #8a837b;

    font-size: 10px;
  }

  .profileActions {
    display: grid;

    grid-template-columns:
      1fr 1fr;

    gap: 9px;

    margin-top: 13px;
  }

  .darkButton,
  .lightButton {
    min-height: 46px;

    border-radius: 14px;

    padding:
      0 15px;

    font-weight: 750;

    cursor: pointer;
  }

  .darkButton {
    background: #202020;
    color: #fff;
  }

  .lightButton {
    background: #f0ece6;
    color: #34312d;
  }

  .profileEditor {
    margin-top: 14px;

    padding: 18px;

    background: #fff;

    border-radius: 22px;
  }

  .profileEditor label {
    display: block;

    margin-bottom: 13px;

    color: #5e5851;

    font-size: 12px;
    font-weight: 700;
  }

  .profileEditor input,
  .profileEditor textarea {
    width: 100%;

    margin-top: 7px;

    padding: 13px;

    border:
      1px solid #e1dbd3;

    border-radius: 14px;

    background: #faf9f7;

    outline: none;
  }

  .profileEditor textarea {
    min-height: 90px;
    resize: vertical;
  }

  .collectionsSection {
    margin-top: 26px;
  }

  .collectionsHeading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 13px;
  }

  .collectionsHeading h2 {
    margin: 0;
    font-size: 22px;
  }

  .collectionCreateButton {
    border: 0;
    border-radius: 999px;
    padding: 10px 13px;
    background: #202020;
    color: #fff;
    font-size: 12px;
    font-weight: 750;
    cursor: pointer;
  }

  .collectionForm {
    display: grid;
    gap: 9px;
    margin-bottom: 14px;
    padding: 15px;
    border-radius: 18px;
    background: #fff;
  }

  .collectionForm input,
  .collectionForm textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid #e5e0d9;
    border-radius: 12px;
    background: #faf9f7;
    outline: none;
  }

  .collectionForm textarea {
    min-height: 65px;
    resize: vertical;
  }

  .collectionGrid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 12px;
  }

  .collectionCard {
    overflow: hidden;
    border-radius: 19px;
    background: #fff;
  }

  .collectionCover {
    width: 100%;
    height: 125px;
    object-fit: cover;
    display: block;
    background: #eee9e1;
  }

  .collectionCardBody {
    padding: 13px;
  }

  .collectionCardTitle {
    font-size: 16px;
    font-weight: 800;
  }

  .collectionCardDescription,
  .collectionCardMeta {
    margin-top: 5px;
    color: #8a837b;
    font-size: 11px;
    line-height: 1.4;
  }

  .collectionPlaces {
    display: grid;
    gap: 9px;
    margin-top: 12px;
  }

  .collectionPlace {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px;
    border-radius: 13px;
    background: #f7f5f1;
  }

  .collectionPlace img {
    width: 48px;
    height: 48px;
    border-radius: 10px;
    object-fit: cover;
  }

  .collectionPlaceInfo {
    flex: 1;
    min-width: 0;
    font-size: 12px;
    font-weight: 700;
  }

  .collectionPlace button {
    border: 0;
    background: transparent;
    color: #a29a90;
    font-size: 18px;
    cursor: pointer;
  }

  .collectionPicker {
    display: grid;
    gap: 8px;
    margin-top: 15px;
    padding: 14px;
    border-radius: 16px;
    background: #f5f3ef;
  }

  .collectionPicker button {
    min-height: 40px;
    border: 0;
    border-radius: 11px;
    background: #fff;
    text-align: left;
    padding: 0 12px;
    cursor: pointer;
  }

  .collectionEmpty {
    padding: 18px;
    border-radius: 17px;
    background: #fff;
    color: #817a72;
    font-size: 13px;
    line-height: 1.5;
  }

  .likedSection {
    margin-top: 24px;
  }

  .likedSection h2 {
    margin:
      0 0 14px;

    font-size: 22px;
  }

  .likedList {
    display: grid;
    gap: 12px;
  }

  .likedItem {
    width: 100%;

    display: flex;
    align-items: center;

    gap: 12px;

    padding: 10px;

    border-radius: 18px;

    background: #fff;

    text-align: left;

    cursor: pointer;
  }

  .likedItem img {
    width: 65px;
    height: 65px;

    object-fit: cover;

    border-radius: 14px;
  }

  .likedItemTitle {
    font-weight: 800;
  }

  .likedItemSub {
    margin-top: 4px;

    color: #e54848;

    font-size: 13px;
  }

  .bottomNav {
    position: fixed;

    left: 12px;
    right: 12px;
    bottom: 12px;

    z-index: 50;

    height: 70px;

    display: grid;

    grid-template-columns:
      1fr 1fr 1fr;

    align-items: center;

    border-radius: 25px;

    background:
      rgba(255,255,255,.96);

    box-shadow:
      0 15px 40px
      rgba(0,0,0,.13);
  }

  .navButton {
    background: transparent;

    color: #99928a;

    cursor: pointer;

    font-size: 11px;
    font-weight: 700;
  }

  .navButton span {
    display: block;

    margin-bottom: 3px;

    font-size: 22px;
  }

  .navButton.active {
    color: #202020;
  }

  .navButton.plus {
    justify-self: center;

    width: 44px;
    height: 44px;

    border-radius: 50%;

    background: #202020;
    color: #fff;

    font-size: 25px;
  }

  .modal {
    position: fixed;

    inset: 0;

    z-index: 100;

    display: flex;

    align-items: flex-end;
    justify-content: center;

    padding: 12px;

    background:
      rgba(0,0,0,.45);
  }

  .modalCard {
    position: relative;

    width: min(620px,100%);

    max-height: 92vh;

    overflow: auto;

    border-radius: 28px;

    background: #fff;
  }

  .modalClose {
    position: absolute;

    right: 12px;
    top: 12px;

    z-index: 2;

    width: 38px;
    height: 38px;

    border-radius: 50%;

    background:
      rgba(255,255,255,.95);

    font-size: 23px;

    cursor: pointer;
  }

  .modalImage {
    display: block;

    width: 100%;
    height: 270px;

    object-fit: cover;
  }

  .modalBody {
    padding: 20px;
  }

  .modalHeader {
    display: flex;

    justify-content: space-between;

    gap: 12px;
  }

  .modalBody h2 {
    margin:
      7px 0;

    font-size: 28px;
  }

  .modalBody p {
    color: #6f6961;

    line-height: 1.55;
  }

  .modalLike {
    flex-shrink: 0;

    width: 48px;
    height: 48px;

    border-radius: 50%;

    background: #f0ece6;

    font-size: 22px;

    cursor: pointer;
  }

  .modalLike.liked {
    color: #e54848;
    background: #fae8e8;
  }

  .modalTags {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }

  .modalTags span {
    padding:
      6px 9px;

    border-radius: 999px;

    background: #f0ece6;

    color: #777169;

    font-size: 10px;
  }

  .modalInput,
  .modalTextarea {
    width: 100%;

    padding: 14px;

    margin-bottom: 10px;

    border:
      1px solid #e5e0d9;

    border-radius: 13px;

    background: #f8f6f2;

    outline: none;
  }

  .modalTextarea {
    min-height: 90px;

    resize: vertical;
  }

  .photoPicker {
    display: block;

    width: 100%;

    margin-bottom: 10px;

    padding: 16px;

    border-radius: 14px;

    background: #f0ece6;

    text-align: center;

    font-weight: 700;

    cursor: pointer;
  }

  .photoPicker input {
    display: none;
  }

  .photoPreview {
    margin-bottom: 10px;

    overflow: hidden;

    border-radius: 14px;
  }

  .photoPreview img {
    display: block;

    width: 100%;
    max-height: 230px;

    object-fit: cover;
  }

  @media (max-width: 560px) {
    .grid {
      grid-template-columns: 1fr;
    }

    .modal {
      padding: 0;
    }

    .modalCard {
      border-radius:
        28px 28px 0 0;
    }
  }
`;


function MapView({ locations, onSelect }) {
  const mapElement = React.useRef(null);

  React.useEffect(() => {
    if (!mapElement.current || !window.L) return;

    const moscowCenter = [55.751244, 37.618423];
    const map = window.L.map(mapElement.current, {
      center: moscowCenter,
      zoom: 11,
      scrollWheelZoom: false,
    });

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    const points = locations.filter((item) =>
      Number.isFinite(item.latitude) && Number.isFinite(item.longitude)
    );

    points.forEach((location) => {
      const marker = window.L.circleMarker(
        [location.latitude, location.longitude],
        {
          radius: 9,
          color: "#fff",
          weight: 3,
          fillColor: "#292722",
          fillOpacity: 1,
        }
      ).addTo(map);

      marker.bindTooltip(location.title, { direction: "top", offset: [0, -8] });
      marker.on("click", () => onSelect(location));
    });

    if (points.length > 1) {
      const bounds = window.L.latLngBounds(
        points.map((point) => [point.latitude, point.longitude])
      );
      map.fitBounds(bounds.pad(0.18), { maxZoom: 14 });
    } else if (points.length === 1) {
      map.setView([points[0].latitude, points[0].longitude], 14);
    }

    const refresh = () => map.invalidateSize();
    window.setTimeout(refresh, 120);

    return () => map.remove();
  }, [locations, onSelect]);

  const mappedCount = locations.filter((item) =>
    Number.isFinite(item.latitude) && Number.isFinite(item.longitude)
  ).length;

  return (
    <div>
      <div ref={mapElement} className="mapCanvas" />
      {mappedCount === 0 && (
        <div className="mapEmpty">
          У этих мест пока нет координат. Добавь адрес, широту и долготу при создании локации — и она появится на карте.
        </div>
      )}
      {mappedCount > 0 && mappedCount < locations.length && (
        <div className="resultInfo">
          На карте отмечено: {mappedCount} из {locations.length}. У остальных мест пока нет координат.
        </div>
      )}
    </div>
  );
}

function App() {
  const [active, setActive] =
    React.useState("home");

  const [locations, setLocations] =
    React.useState(demoLocations);

  const [myLocationIds, setMyLocationIds] = React.useState(() => {
    try {
      const saved = localStorage.getItem(`v-kadre-my-locations-${getUserId()}`);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  });

  const [loading, setLoading] =
    React.useState(true);

  const [selectedLocation, setSelectedLocation] =
    React.useState(null);

  const [collections, setCollections] = React.useState(() => {
    try {
      const saved = localStorage.getItem(`v-kadre-collections-${getUserId()}`);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Ошибка загрузки подборок:", error);
      return [];
    }
  });

  const [showCollectionCreator, setShowCollectionCreator] =
    React.useState(false);

  const [newCollectionName, setNewCollectionName] =
    React.useState("");

  const [newCollectionDescription, setNewCollectionDescription] =
    React.useState("");

  const [showCollectionPicker, setShowCollectionPicker] =
    React.useState(false);

  const [likedLocations, setLikedLocations] =
    React.useState({});

  const [showAddLocation, setShowAddLocation] =
    React.useState(false);

  const [savingLocation, setSavingLocation] =
    React.useState(false);
  const [editingLocationId, setEditingLocationId] = React.useState(null);

  const [search, setSearch] =
    React.useState("");

  const [activeFilter, setActiveFilter] =
    React.useState("Все");

  const [selectedMood, setSelectedMood] =
    React.useState("Любое настроение");

  const [viewMode, setViewMode] =
    React.useState("feed");

  const [editingProfile, setEditingProfile] =
    React.useState(false);

  const [sharedProfile, setSharedProfile] =
    React.useState(null);

  const [sharedCollection, setSharedCollection] =
    React.useState(null);

  const [friendUsername, setFriendUsername] = React.useState("");

  const [profile, setProfile] =
    React.useState({
      name: "Анастасия",
      username: "",
      bio: "",
      avatar: "",
    });

  const [newLocation, setNewLocation] =
    React.useState({
      name: "",
      description: "",
      emoji: "📍",
      tags: "",
      rating: "5",
      moods: "Прогулка",
      address: "",
      latitude: "",
      longitude: "",
      imageFile: null,
    });

  React.useEffect(() => {
    loadLocations();
    loadLikes();
    loadProfile();
    readSharedProfile();
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem(
        `v-kadre-collections-${getUserId()}`,
        JSON.stringify(collections)
      );
    } catch (error) {
      console.error("Ошибка сохранения подборок:", error);
    }
  }, [collections]);

  function loadProfile() {
    try {
      const profileKey = getProfileStorageKey();
      let saved = localStorage.getItem(profileKey);

      // Переносим старый профиль этого браузера в персональное хранилище.
      if (!saved) {
        const oldSavedProfile = localStorage.getItem("v-kadre-profile");
        if (oldSavedProfile) {
          saved = oldSavedProfile;
          localStorage.setItem(profileKey, oldSavedProfile);
          localStorage.removeItem("v-kadre-profile");
        }
      }

      if (saved) {
        const parsed = JSON.parse(saved);
        setProfile((current) => ({
          ...current,
          ...parsed,
        }));
      } else {
        const telegramUser =
          window.Telegram?.WebApp?.initDataUnsafe?.user;
        if (telegramUser?.first_name) {
          setProfile((current) => ({
            ...current,
            name: telegramUser.first_name,
            username: telegramUser.username || current.username,
          }));
        }
      }
    } catch (error) {
      console.error("Ошибка загрузки профиля:", error);
    }
  }

  function readSharedProfile() {
    const params =
      new URLSearchParams(
        window.location.search
      );

    const sharedCollectionData = params.get("collection");
    if (sharedCollectionData) {
      try {
        const decoded = decodeURIComponent(
          Array.from(atob(sharedCollectionData.replace(/-/g, "+").replace(/_/g, "/")))
            .map((character) => "%" + character.charCodeAt(0).toString(16).padStart(2, "0"))
            .join("")
        );
        const parsed = JSON.parse(decoded);
        if (parsed && typeof parsed.name === "string" && Array.isArray(parsed.places)) {
          setSharedCollection(parsed);
          setActive("profile");
          return;
        }
      } catch (error) {
        console.error("Не удалось открыть подборку по ссылке:", error);
      }
    }

    const username =
      params.get("profile");

    if (!username) return;

    setSharedProfile({
      username,
      name:
        params.get("name") ||
        "Профиль пользователя",
      bio:
        params.get("bio") ||
        "",
    });

    setActive("profile");
  }

  async function loadLocations() {
    if (!supabase) {
      setLoading(false);
      return;
    }

    const normalizeLocationTitle = (value) =>
      String(value || "")
        .toLocaleLowerCase("ru")
        .replace(/ё/g, "е")
        .replace(/^парк\\s+/u, "")
        .replace(/[^а-яa-z0-9]/g, "");

    try {
      // Добавляем в базу демонстрационные места, которых там ещё нет.
      // Это нужно, чтобы у каждой карточки был настоящий ID из Supabase
      // и её можно было лайкать и добавлять в подборки.
      const { data: existingRows, error: existingError } = await supabase
        .from("locations")
        .select("name");

      if (existingError) throw existingError;

      const existingNames = new Set(
        (existingRows || [])
          .map((item) => normalizeLocationTitle(item.name))
          .filter(Boolean)
      );

      const missingDemoLocations = demoLocations.filter(
        (item) => !existingNames.has(normalizeLocationTitle(item.title))
      );

      if (missingDemoLocations.length > 0) {
        const rowsToInsert = missingDemoLocations.map((item) => ({
          name: item.title,
          description: item.description,
          emoji: item.emoji || "📍",
          tags: Array.isArray(item.tags) ? item.tags : [],
          moods: Array.isArray(item.moods) ? item.moods : [],
          rating: item.rating ?? null,
          image_url: item.image || null,
          user_added: false,
          address: item.address || null,
          latitude: item.latitude ?? null,
          longitude: item.longitude ?? null,
        }));

        const { error: insertError } = await supabase
          .from("locations")
          .insert(rowsToInsert);

        if (insertError) throw insertError;
      }

      const { data, error } = await supabase
        .from("locations")
        .select(
          "id, created_at, name, description, emoji, moods, tags, rating, image_url, user_added, address, latitude, longitude"
        )
        .order("created_at", { ascending: false });

      if (error) throw error;

      const demoByTitle = new Map(
        demoLocations.map((item) => [
          normalizeLocationTitle(item.title),
          item,
        ])
      );
      const seenTitles = new Set();
      const demoIdToDatabaseId = new Map();

      const prepared = (data || [])
        .map((item) => {
          const normalizedTitle = normalizeLocationTitle(item.name);
          const demo = demoByTitle.get(normalizedTitle);

          if (demo && !demoIdToDatabaseId.has(demo.id)) {
            demoIdToDatabaseId.set(demo.id, item.id);
          }

          return {
            id: item.id,
            title: demo?.title || item.name || "Без названия",
            description:
              demo?.description ||
              item.description ||
              "Красивое место для прогулки.",
            image:
              demo?.image ||
              getUserPhoto(item.name) ||
              item.image_url ||
              FALLBACK_IMAGE,
            rating: demo?.rating ?? item.rating ?? null,
            emoji: demo?.emoji || item.emoji || "📍",
            tags: demo?.tags || (Array.isArray(item.tags) ? item.tags : []),
            moods:
              demo?.moods || (Array.isArray(item.moods) ? item.moods : []),
            address: demo?.address || item.address || "",
            latitude:
              demo?.latitude ??
              (item.latitude == null ? null : Number(item.latitude)),
            longitude:
              demo?.longitude ??
              (item.longitude == null ? null : Number(item.longitude)),
          };
        })
        .filter((item) => {
          const normalizedTitle = normalizeLocationTitle(item.title);
          if (!normalizedTitle || seenTitles.has(normalizedTitle)) return false;
          seenTitles.add(normalizedTitle);
          return true;
        });

      // Сохраняем старые места в подборках: заменяем временные demo-ID
      // на настоящие ID записей в Supabase.
      if (demoIdToDatabaseId.size > 0) {
        const collectionsKey = `v-kadre-collections-${getUserId()}`;
        try {
          const savedCollections = JSON.parse(
            localStorage.getItem(collectionsKey) || "[]"
          );
          const updatedCollections = savedCollections.map((collection) => ({
            ...collection,
            locationIds: (collection.locationIds || []).map(
              (id) => demoIdToDatabaseId.get(id) || id
            ),
          }));
          localStorage.setItem(
            collectionsKey,
            JSON.stringify(updatedCollections)
          );
          setCollections(updatedCollections);
        } catch (storageError) {
          console.error("Не удалось обновить ID мест в подборках:", storageError);
        }
      }

      setLocations(prepared.length > 0 ? prepared : demoLocations);
    } catch (error) {
      console.error("Ошибка загрузки или синхронизации locations:", error);
    } finally {
      setLoading(false);
    }
  }

  async function loadLikes() {
    if (!supabase) return;

    try {
      const {
        data,
        error,
      } = await supabase
        .from("location_likes")
        .select("location_id")
        .eq(
          "user_id",
          getUserId()
        );

      if (error) {
        console.error(
          "Ошибка загрузки лайков:",
          error
        );
        return;
      }

      const likes = {};

      (data || []).forEach(
        (item) => {
          likes[
            item.location_id
          ] = true;
        }
      );

      setLikedLocations(
        likes
      );
    } catch (error) {
      console.error(
        "Likes error:",
        error
      );
    }
  }

  async function toggleLike(id) {
    const currentlyLiked =
      Boolean(
        likedLocations[id]
      );

    setLikedLocations(
      (current) => ({
        ...current,
        [id]:
          !currentlyLiked,
      })
    );

    if (!supabase) return;

    const userId =
      getUserId();

    try {
      if (currentlyLiked) {
        const { error } =
          await supabase
            .from(
              "location_likes"
            )
            .delete()
            .eq(
              "location_id",
              id
            )
            .eq(
              "user_id",
              userId
            );

        if (error) {
          throw error;
        }
      } else {
        const { error } =
          await supabase
            .from(
              "location_likes"
            )
            .insert({
              location_id: id,
              user_id: userId,
            });

        if (error) {
          throw error;
        }
      }
    } catch (error) {
      console.error(
        "Ошибка лайка:",
        error
      );

      setLikedLocations(
        (current) => ({
          ...current,
          [id]:
            currentlyLiked,
        })
      );
    }
  }

  async function addLocation() {
    if (!supabase) {
      alert(
        "Supabase не подключён"
      );
      return;
    }

    if (
      !newLocation.name.trim()
    ) {
      alert(
        "Введите название места"
      );
      return;
    }

    setSavingLocation(true);

    try {
      let imageUrl = "";

      if (
        newLocation.imageFile
      ) {
        const file =
          newLocation.imageFile;

        const extension =
          file.name
            .split(".")
            .pop() ||
          "jpg";

        const fileName =
          `${Date.now()}-${Math.random()
            .toString(36)
            .slice(2)}.${extension}`;

        const filePath =
          `locations/${fileName}`;

        const {
          error:
            uploadError,
        } =
          await supabase.storage
            .from(
              "location-images"
            )
            .upload(
              filePath,
              file,
              {
                cacheControl:
                  "3600",
                upsert:
                  false,
                contentType:
                  file.type ||
                  "image/jpeg",
              }
            );

        if (uploadError) {
          throw new Error(
            `Фото: ${uploadError.message}`
          );
        }

        const {
          data:
            publicData,
        } =
          supabase.storage
            .from(
              "location-images"
            )
            .getPublicUrl(
              filePath
            );

        imageUrl =
          publicData?.publicUrl ||
          "";
      }

      if (!imageUrl) {
        imageUrl =
          FALLBACK_IMAGE;
      }

      const tags =
        newLocation.tags
          .split(",")
          .map(
            (tag) =>
              tag.trim()
          )
          .filter(Boolean);

      const payload = {
        name: newLocation.name.trim(),
        description: newLocation.description.trim() || "Красивое место для прогулки.",
        emoji: newLocation.emoji.trim() || "📍",
        tags,
        moods: newLocation.moods.split(",").map((mood) => mood.trim()).filter(Boolean),
        address: newLocation.address.trim() || null,
        latitude: newLocation.latitude === "" ? null : Number(newLocation.latitude),
        longitude: newLocation.longitude === "" ? null : Number(newLocation.longitude),
        rating: Number(newLocation.rating) || 5,
        ...(newLocation.imageFile || !editingLocationId ? { image_url: imageUrl } : {}),
        user_added: true,
      };
      const query = editingLocationId
        ? supabase.from("locations").update(payload).eq("id", editingLocationId)
        : supabase.from("locations").insert(payload);
      const { data, error } = await query.select().single();

      if (error) {
        throw error;
      }

      const prepared = {
        id: data.id,

        title:
          data.name ||
          "Без названия",

        description:
          data.description ||
          "Красивое место для прогулки.",

        image:
          data.image_url ||
          FALLBACK_IMAGE,

        rating:
          data.rating ??
          null,

        emoji:
          data.emoji ||
          "📍",

        tags:
          Array.isArray(
            data.tags
          )
            ? data.tags
            : [],

        moods:
          Array.isArray(data.moods)
            ? data.moods
            : [],

        address: data.address || "",
        latitude: data.latitude == null ? null : Number(data.latitude),
        longitude: data.longitude == null ? null : Number(data.longitude),
      };

      setLocations(
        (current) => [
          prepared,
          ...current,
        ]
      );

      if (editingLocationId) {
        setLocations((current) => current.map((item) => item.id === prepared.id ? prepared : item));
        setSelectedLocation(prepared);
      } else {
        setLocations((current) => [prepared, ...current]);
        setMyLocationIds((current) => {
          const next = [...current, prepared.id];
          localStorage.setItem(`v-kadre-my-locations-${getUserId()}`, JSON.stringify(next));
          return next;
        });
      }
      setEditingLocationId(null);
      setNewLocation({
        name: "",
        description: "",
        emoji: "📍",
        tags: "",
        rating: "5",
        moods: "Прогулка",
        address: "",
        latitude: "",
        longitude: "",
        imageFile: null,
      });

      setShowAddLocation(false);
      alert(editingLocationId ? "Изменения сохранены ❤️" : "Локация добавлена ❤️");
    } catch (error) {
      console.error(
        "Ошибка добавления:",
        error
      );

      alert(
        "Не удалось добавить локацию:\n" +
          error.message
      );
    } finally {
      setSavingLocation(
        false
      );
    }
  }

  function startEditingLocation(location) {
    if (!myLocationIds.includes(location.id)) return;
    setEditingLocationId(location.id);
    setNewLocation({
      name: location.title || "",
      description: location.description || "",
      emoji: location.emoji || "📍",
      tags: (location.tags || []).join(", "),
      rating: String(location.rating || 5),
      moods: (location.moods || []).join(", ") || "Прогулка",
      address: location.address || "",
      latitude: location.latitude == null ? "" : String(location.latitude),
      longitude: location.longitude == null ? "" : String(location.longitude),
      imageFile: null,
    });
    setPreviewUrl(location.image || "");
    setSelectedLocation(null);
    setShowAddLocation(true);
  }

  async function deleteLocation(location) {
    if (!myLocationIds.includes(location.id)) return;
    if (!window.confirm(`Удалить место «${location.title}»? Это действие нельзя отменить.`)) return;
    try {
      const { error } = await supabase.from("locations").delete().eq("id", location.id);
      if (error) throw error;
      setLocations((current) => current.filter((item) => item.id !== location.id));
      setSelectedLocation(null);
      setMyLocationIds((current) => {
        const next = current.filter((id) => id !== location.id);
        localStorage.setItem(`v-kadre-my-locations-${getUserId()}`, JSON.stringify(next));
        return next;
      });
      alert("Локация удалена.");
    } catch (error) {
      console.error("Ошибка удаления локации:", error);
      alert("Не удалось удалить место. Возможно, база данных пока не разрешает удаление. Напиши мне, и я помогу настроить доступ.");
    }
  }

  function handlePhotoSelect(
    event
  ) {
    const file =
      event.target.files?.[0];

    if (!file) return;

    setNewLocation(
      (current) => ({
        ...current,
        imageFile: file,
      })
    );
  }

  async function shareCollection(collection) {
    const collectionPlaces = locations
      .filter((location) => collection.locationIds.includes(location.id))
      .map((location) => ({
        title: location.title,
        description: location.description || "",
        image: location.image || FALLBACK_IMAGE,
        emoji: location.emoji || "📍",
        rating: location.rating ?? null,
        tags: Array.isArray(location.tags) ? location.tags : [],
        address: location.address || "",
        latitude: Number.isFinite(location.latitude) ? location.latitude : null,
        longitude: Number.isFinite(location.longitude) ? location.longitude : null,
      }));

    if (collectionPlaces.length === 0) {
      alert("Добавь хотя бы одно место, прежде чем делиться подборкой.");
      return;
    }

    const payload = {
      name: collection.name,
      description: collection.description || "",
      places: collectionPlaces,
    };

    const encoded = btoa(
      Array.from(new TextEncoder().encode(JSON.stringify(payload)))
        .map((byte) => String.fromCharCode(byte))
        .join("")
    )
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");

    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("collection", encoded);
    url.hash = "";

    const shareText = `Подборка «${collection.name}» из приложения «В кадре»`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: collection.name,
          text: shareText,
          url: url.toString(),
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url.toString());
        alert("Ссылка на подборку скопирована ❤️");
      } else {
        window.prompt("Скопируй ссылку на подборку:", url.toString());
      }
    } catch (error) {
      if (error?.name !== "AbortError") {
        console.error("Ошибка отправки подборки:", error);
        window.prompt("Скопируй ссылку на подборку:", url.toString());
      }
    }
  }

  function createCollection() {
    const name = newCollectionName.trim();
    if (!name) {
      alert("Придумай название подборки");
      return;
    }

    setCollections((current) => [
      ...current,
      {
        id: `collection-${Date.now()}`,
        name,
        description: newCollectionDescription.trim(),
        locationIds: [],
        createdAt: new Date().toISOString(),
      },
    ]);
    setNewCollectionName("");
    setNewCollectionDescription("");
    setShowCollectionCreator(false);
  }

  function addLocationToCollection(collectionId) {
    if (!selectedLocation) return;

    setCollections((current) =>
      current.map((collection) =>
        collection.id === collectionId
          ? {
              ...collection,
              locationIds: collection.locationIds.includes(selectedLocation.id)
                ? collection.locationIds
                : [...collection.locationIds, selectedLocation.id],
            }
          : collection
      )
    );
    setShowCollectionPicker(false);
    alert("Место добавлено в подборку ❤️");
  }

  function removeLocationFromCollection(collectionId, locationId) {
    setCollections((current) =>
      current.map((collection) =>
        collection.id === collectionId
          ? {
              ...collection,
              locationIds: collection.locationIds.filter((id) => id !== locationId),
            }
          : collection
      )
    );
  }

  function deleteCollection(collectionId) {
    if (!window.confirm("Удалить эту подборку?")) return;
    setCollections((current) =>
      current.filter((collection) => collection.id !== collectionId)
    );
  }

  function handleAvatarSelect(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Пожалуйста, выбери изображение.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 420;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const avatar = canvas.toDataURL("image/jpeg", 0.78);
        setProfile((current) => ({ ...current, avatar }));
        event.target.value = "";
      };
      image.onerror = () => alert("Не получилось открыть это изображение. Попробуй другое.");
      image.src = reader.result;
    };
    reader.onerror = () => alert("Не удалось прочитать фотографию.");
    reader.readAsDataURL(file);
  }

  function searchTelegramFriend() {
    const username = friendUsername.replace(/^@+/, "").trim();
    if (!username) {
      alert("Введи Telegram username друга, например @username.");
      return;
    }
    if (!/^[a-zA-Z0-9_]{5,32}$/.test(username)) {
      alert("Проверь username: используй латинские буквы, цифры и подчёркивание.");
      return;
    }
    window.open(`https://t.me/${username}`, "_blank", "noopener,noreferrer");
  }

  function inviteTelegramFriends() {
    const url = window.location.origin + window.location.pathname;
    const text = "Давай искать красивые места и собирать маршруты вместе в приложении «В кадре» ❤️";
    const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  }

  function saveProfile() {
    const cleanUsername =
      profile.username
        .replace(
          /^@+/,
          ""
        )
        .trim();

    const next = {
      ...profile,
      username:
        cleanUsername,
    };

    setProfile(next);

    localStorage.setItem(
      getProfileStorageKey(),
      JSON.stringify(next)
    );

    setEditingProfile(
      false
    );

    alert(
      "Профиль сохранён ❤️"
    );
  }

  async function shareProfile() {
    const username =
      profile.username
        .replace(
          /^@+/,
          ""
        )
        .trim() ||
      "user";

    const params =
      new URLSearchParams({
        profile:
          username,

        name:
          profile.name ||
          "Профиль пользователя",

        bio:
          profile.bio ||
          "",
      });

    const url =
      `${window.location.origin}${window.location.pathname}?${params.toString()}`;

    const shareText =
      `Мой профиль в «В кадре»: @${username}`;

    try {
      if (
        navigator.share
      ) {
        await navigator.share({
          title:
            "Профиль в «В кадре»",
          text:
            shareText,
          url,
        });
      } else {
        const telegramUrl =
          `https://t.me/share/url?url=${encodeURIComponent(
            url
          )}&text=${encodeURIComponent(
            shareText
          )}`;

        window.open(
          telegramUrl,
          "_blank"
        );
      }
    } catch (error) {
      if (
        error?.name !==
        "AbortError"
      ) {
        console.error(
          "Ошибка шаринга:",
          error
        );
      }
    }
  }

  const previewUrl =
    React.useMemo(() => {
      if (
        !newLocation.imageFile
      ) {
        return "";
      }

      return URL.createObjectURL(
        newLocation.imageFile
      );
    }, [
      newLocation.imageFile,
    ]);

  React.useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(
          previewUrl
        );
      }
    };
  }, [previewUrl]);

  const likesCount =
    Object.values(
      likedLocations
    ).filter(Boolean)
      .length;

  const likedLocationList =
    locations.filter(
      (location) =>
        likedLocations[
          location.id
        ]
    );

  const filterNames = [
    "Все",
    "Прогулка",
    "Свидание",
    "Фото",
    "Природа",
    "Город",
    "Закат",
    "Парк",
    "Вид",
  ];

  const filteredLocations =
    locations.filter(
      (location) => {
        const query =
          search
            .trim()
            .toLowerCase();

        const tags =
          Array.isArray(
            location.tags
          )
            ? location.tags
            : [];

        const searchable =
          [
            location.title,
            location.description,
            ...tags,
          ]
            .join(" ")
            .toLowerCase();

        const matchesSearch =
          !query ||
          searchable.includes(
            query
          );

        const matchesFilter =
          activeFilter ===
            "Все" ||
          tags.some(
            (tag) =>
              String(tag)
                .toLowerCase()
                .includes(
                  activeFilter.toLowerCase()
                )
          );

        const moods = Array.isArray(location.moods)
          ? location.moods
          : [];

        const matchesMood =
          selectedMood === "Любое настроение" ||
          moods.includes(selectedMood);

        return (
          matchesSearch &&
          matchesFilter &&
          matchesMood
        );
      }
    );

  return (
    <>
      <style>
        {styles}
      </style>

      <div className="app">

        <header className="header">

          <div>
            <div className="logo">
              В кадре
            </div>

            <div className="caption">
              места • люди • моменты
            </div>
          </div>

          <button
            className="avatar"
            onClick={() =>
              setActive(
                "profile"
              )
            }
          >
            А
          </button>

        </header>

        <main className="content">

          {active ===
            "home" && (
            <>

              <section className="hero">

                <div className="eyebrow">
                  твоя лента
                </div>

                <h1>
                  Найди место
                  <br />
                  <em>в кадре.</em>
                </h1>

                <p>
                  Локации для
                  прогулок,
                  свиданий,
                  вдохновения
                  и красивых
                  фотографий.
                </p>

              </section>

              <section className="moodSection">
                <h2 className="moodHeading">Какое у тебя настроение?</h2>
                <p className="moodHint">Подберём места под то, что хочется почувствовать</p>
                <div className="moodChoices">
                  {["Любое настроение", ...MOOD_OPTIONS].map((mood) => (
                    <button
                      key={mood}
                      className={selectedMood === mood ? "moodButton active" : "moodButton"}
                      onClick={() => setSelectedMood(mood)}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </section>

              <h2 className="sectionTitle">
                Места рядом с твоим настроением
              </h2>

              <div className="searchBox">

                <input
                  className="searchInput"
                  value={search}
                  onChange={(
                    event
                  ) =>
                    setSearch(
                      event.target.value
                    )
                  }
                  placeholder="Найти место..."
                />

                <span className="searchIcon">
                  ⌕
                </span>

              </div>

              <div className="filters">

                {filterNames.map(
                  (filter) => (
                    <button
                      key={filter}
                      className={
                        activeFilter ===
                        filter
                          ? "filterButton active"
                          : "filterButton"
                      }
                      onClick={() =>
                        setActiveFilter(
                          filter
                        )
                      }
                    >
                      {filter}
                    </button>
                  )
                )}

              </div>

              <div className="viewSwitch" role="group" aria-label="Способ просмотра мест">
                <button
                  className={viewMode === "feed" ? "active" : ""}
                  onClick={() => setViewMode("feed")}
                >
                  Лента
                </button>
                <button
                  className={viewMode === "map" ? "active" : ""}
                  onClick={() => setViewMode("map")}
                >
                  Карта
                </button>
              </div>

              {!loading && (
                <div className="resultInfo">
                  Найдено:{" "}
                  {
                    filteredLocations.length
                  }
                </div>
              )}

              {loading ? (

                <div className="loading">
                  Загружаем
                  локации…
                </div>

              ) : filteredLocations.length === 0 ? (

                <div className="empty">
                  Ничего не
                  нашли. Попробуй
                  другой запрос
                  или фильтр.
                </div>

              ) : viewMode === "map" ? (

                <MapView
                  locations={filteredLocations}
                  onSelect={setSelectedLocation}
                />

              ) : (

                <div className="grid">

                  {filteredLocations.map(
                    (location) => {

                      const liked =
                        Boolean(
                          likedLocations[
                            location.id
                          ]
                        );

                      return (
                        <article
                          className="card"
                          key={
                            location.id
                          }
                        >

                          <div className="imageWrap">

                            <img
                              className="cardImage"
                              src={
                                location.image
                              }
                              alt={
                                location.title
                              }
                              onError={(
                                event
                              ) => {
                                event.currentTarget.src =
                                  FALLBACK_IMAGE;
                              }}
                            />

                            <button
                              className={
                                liked
                                  ? "likeButton liked"
                                  : "likeButton"
                              }
                              onClick={() =>
                                toggleLike(
                                  location.id
                                )
                              }
                              aria-label={
                                liked
                                  ? "Убрать лайк"
                                  : "Поставить лайк"
                              }
                            >
                              {liked
                                ? "♥"
                                : "♡"}
                            </button>

                            {location.rating && (
                              <div className="rating">
                                ★{" "}
                                {
                                  location.rating
                                }
                              </div>
                            )}

                          </div>

                          <div className="cardBody">

                            <div className="cardTop">

                              <span className="emoji">
                                {
                                  location.emoji ||
                                  "📍"
                                }
                              </span>

                              <span className="tag">
                                локация
                              </span>

                            </div>

                            <h3>
                              {
                                location.title
                              }
                            </h3>

                            <p>
                              {
                                location.description
                              }
                            </p>

                            {location.tags.length >
                              0 && (

                              <div className="tags">

                                {location.tags
                                  .slice(
                                    0,
                                    4
                                  )
                                  .map(
                                    (tag) => (
                                      <span
                                        key={
                                          tag
                                        }
                                      >
                                        #
                                        {
                                          tag
                                        }
                                      </span>
                                    )
                                  )}

                              </div>

                            )}

                            <div className="cardActions">

                              <button
                                className="openButton"
                                onClick={() =>
                                  setSelectedLocation(
                                    location
                                  )
                                }
                              >
                                Открыть →
                              </button>

                              {myLocationIds.includes(location.id) && (
                                <div className="cardActions">
                                  <button className="openButton" onClick={() => startEditingLocation(location)}>Редактировать</button>
                                  <button className="openButton" onClick={() => deleteLocation(location)}>Удалить</button>
                                </div>
                              )}

                              <button
                                className={
                                  liked
                                    ? "smallLike liked"
                                    : "smallLike"
                                }
                                onClick={() =>
                                  toggleLike(
                                    location.id
                                  )
                                }
                              >
                                {liked
                                  ? "♥"
                                  : "♡"}
                              </button>

                            </div>

                          </div>

                        </article>
                      );
                    }
                  )}

                </div>

              )}

            </>
          )}

          {active ===
            "profile" && (

            <section className="profile">

              {sharedCollection ? (
                <div className="profileCard">
                  <div className="eyebrow">Подборка из «В кадре»</div>
                  <h1>{sharedCollection.name}</h1>
                  {sharedCollection.description && (
                    <div className="profileBio">{sharedCollection.description}</div>
                  )}
                  <div className="collectionCardMeta">
                    {sharedCollection.places.length} {sharedCollection.places.length === 1 ? "место" : "мест"}
                  </div>

                  <div className="collectionPlaces" style={{ marginTop: 18 }}>
                    {sharedCollection.places.map((place, index) => (
                      <article className="collectionPlace" key={`${place.title}-${index}`}>
                        <img
                          src={place.image || FALLBACK_IMAGE}
                          alt={place.title}
                          onError={(event) => { event.currentTarget.src = FALLBACK_IMAGE; }}
                        />
                        <div className="collectionPlaceInfo">
                          <div>{place.title}</div>
                          {place.address && (
                            <div style={{ marginTop: 3, color: "#8a837b", fontSize: 10, fontWeight: 400 }}>
                              {place.address}
                            </div>
                          )}
                          {place.description && (
                            <div style={{ marginTop: 4, color: "#6f6961", fontSize: 11, fontWeight: 400 }}>
                              {place.description}
                            </div>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>

                  <button
                    className="darkButton"
                    style={{ width: "100%", marginTop: 18 }}
                    onClick={() => {
                      setSharedCollection(null);
                      setActive("home");
                      window.history.replaceState({}, "", window.location.pathname);
                    }}
                  >
                    Открыть «В кадре»
                  </button>
                </div>
              ) : sharedProfile ? (

                <div className="profileCard">

                  <div className="profileAvatar">
                    {(
                      sharedProfile.name ||
                      "П"
                    )
                      .slice(
                        0,
                        1
                      )
                      .toUpperCase()}
                  </div>

                  <h1>
                    {
                      sharedProfile.name
                    }
                  </h1>

                  <div className="profileUsername">
                    @
                    {
                      sharedProfile.username
                    }
                  </div>

                  {sharedProfile.bio && (
                    <div className="profileBio">
                      {
                        sharedProfile.bio
                      }
                    </div>
                  )}

                  <button
                    className="darkButton"
                    style={{
                      width: "100%",
                    }}
                    onClick={() => {
                      setSharedProfile(
                        null
                      );

                      setActive(
                        "home"
                      );
                    }}
                  >
                    Открыть своё
                    приложение
                  </button>

                </div>

              ) : (

                <>

                  <div className="profileCard">

                    <div className="profileAvatar">
                      {profile.avatar ? (
                        <img src={profile.avatar} alt="Аватар профиля" />
                      ) : (
                        (profile.name || "А").slice(0, 1).toUpperCase()
                      )}
                    </div>

                    <h1>
                      {
                        profile.name ||
                        "Анастасия"
                      }
                    </h1>

                    <div className="profileUsername">
                      {profile.username
                        ? `@${profile.username}`
                        : "Добавь username"}
                    </div>

                    {profile.bio && (
                      <div className="profileBio">
                        {
                          profile.bio
                        }
                      </div>
                    )}

                    <div className="profileStats">

                      <div className="stat">

                        <strong>
                          {
                            myLocationIds.length
                          }
                        </strong>

                        <span>
                          мои локации
                        </span>

                      </div>

                      <div className="stat">

                        <strong>
                          {
                            likesCount
                          }
                        </strong>

                        <span>
                          мои лайки
                        </span>

                      </div>

                      <div className="stat">

                        <strong>
                          0
                        </strong>

                        <span>
                          друзья
                        </span>

                      </div>

                    </div>

                    <div className="profileActions">

                      <button
                        className="darkButton"
                        onClick={() =>
                          setEditingProfile(
                            (current) =>
                              !current
                          )
                        }
                      >
                        {editingProfile
                          ? "Закрыть"
                          : "Изменить профиль"}
                      </button>

                      <button
                        className="lightButton"
                        onClick={
                          shareProfile
                        }
                      >
                        Поделиться
                      </button>

                    </div>

                  </div>

                  {editingProfile && (

                    <div className="profileEditor">

                      <label>
                        Фотография профиля
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarSelect}
                        />
                      </label>

                      {profile.avatar && (
                        <button
                          className="lightButton"
                          style={{ width: "100%", marginBottom: 12 }}
                          onClick={() => setProfile((current) => ({ ...current, avatar: "" }))}
                        >
                          Удалить фотографию
                        </button>
                      )}

                      <label>
                        Имя

                        <input
                          value={
                            profile.name
                          }
                          onChange={(
                            event
                          ) =>
                            setProfile(
                              (current) => ({
                                ...current,
                                name:
                                  event
                                    .target
                                    .value,
                              })
                            )
                          }
                        />

                      </label>

                      <label>
                        Username

                        <input
                          value={
                            profile.username
                          }
                          onChange={(
                            event
                          ) =>
                            setProfile(
                              (current) => ({
                                ...current,
                                username:
                                  event
                                    .target
                                    .value,
                              })
                            )
                          }
                          placeholder="например anastasia"
                        />

                      </label>

                      <label>
                        О себе

                        <textarea
                          value={
                            profile.bio
                          }
                          onChange={(
                            event
                          ) =>
                            setProfile(
                              (current) => ({
                                ...current,
                                bio:
                                  event
                                    .target
                                    .value,
                              })
                            )
                          }
                          placeholder="Пара слов о себе..."
                        />

                      </label>

                      <button
                        className="darkButton"
                        style={{
                          width: "100%",
                        }}
                        onClick={
                          saveProfile
                        }
                      >
                        Сохранить профиль
                      </button>

                    </div>

                  )}

                  <section className="collectionsSection" style={{ marginTop: 18 }}>
                    <div className="collectionsHeading">
                      <h2>Найти друзей</h2>
                    </div>
                    <p style={{ color: "#777169", fontSize: 13, lineHeight: 1.5, margin: "0 0 12px" }}>
                      Введи Telegram username друга, чтобы открыть его профиль в Telegram.
                    </p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}>
                      <input
                        className="modalInput"
                        style={{ margin: 0 }}
                        value={friendUsername}
                        onChange={(event) => setFriendUsername(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") searchTelegramFriend();
                        }}
                        placeholder="@username"
                        aria-label="Telegram username друга"
                      />
                      <button className="darkButton" onClick={searchTelegramFriend}>
                        Найти
                      </button>
                    </div>
                    <button
                      className="lightButton"
                      style={{ width: "100%", marginTop: 10 }}
                      onClick={inviteTelegramFriends}
                    >
                      Пригласить друзей в «В кадре»
                    </button>
                  </section>

                  <section className="collectionsSection">
                    <div className="collectionsHeading">
                      <h2>Мои подборки</h2>
                      <button
                        className="collectionCreateButton"
                        onClick={() => setShowCollectionCreator((value) => !value)}
                      >
                        + Создать
                      </button>
                    </div>

                    {showCollectionCreator && (
                      <div className="collectionForm">
                        <input
                          value={newCollectionName}
                          onChange={(event) => setNewCollectionName(event.target.value)}
                          placeholder="Название, например «Идеальное свидание»"
                          aria-label="Название подборки"
                        />
                        <textarea
                          value={newCollectionDescription}
                          onChange={(event) => setNewCollectionDescription(event.target.value)}
                          placeholder="Короткое описание (необязательно)"
                          aria-label="Описание подборки"
                        />
                        <div className="profileActions">
                          <button className="darkButton" onClick={createCollection}>
                            Создать подборку
                          </button>
                          <button className="lightButton" onClick={() => setShowCollectionCreator(false)}>
                            Отмена
                          </button>
                        </div>
                      </div>
                    )}

                    {collections.length === 0 ? (
                      <div className="collectionEmpty">
                        Здесь будут твои маршруты и любимые места. Создай первую подборку — например, «Места для свиданий» или «Куда сходить с друзьями».
                      </div>
                    ) : (
                      <div className="collectionGrid">
                        {collections.map((collection) => {
                          const collectionPlaces = locations.filter((location) =>
                            collection.locationIds.includes(location.id)
                          );
                          const cover = collectionPlaces[0]?.image || FALLBACK_IMAGE;

                          return (
                            <article className="collectionCard" key={collection.id}>
                              <img className="collectionCover" src={cover} alt="" />
                              <div className="collectionCardBody">
                                <div className="collectionCardTitle">{collection.name}</div>
                                {collection.description && (
                                  <div className="collectionCardDescription">{collection.description}</div>
                                )}
                                <div className="collectionCardMeta">
                                  {collectionPlaces.length} {collectionPlaces.length === 1 ? "место" : "мест"}
                                </div>

                                {collectionPlaces.length > 0 && (
                                  <div className="collectionPlaces">
                                    {collectionPlaces.map((location) => (
                                      <div className="collectionPlace" key={location.id}>
                                        <img src={location.image} alt={location.title} />
                                        <div
                                          className="collectionPlaceInfo"
                                          onClick={() => setSelectedLocation(location)}
                                        >
                                          {location.title}
                                        </div>
                                        <button
                                          onClick={() => removeLocationFromCollection(collection.id, location.id)}
                                          aria-label="Убрать место из подборки"
                                        >
                                          ×
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                <div className="profileActions">
                                  <button
                                    className="darkButton"
                                    onClick={() => shareCollection(collection)}
                                  >
                                    Поделиться ссылкой
                                  </button>
                                  <button
                                    className="lightButton"
                                    onClick={() => deleteCollection(collection.id)}
                                  >
                                    Удалить
                                  </button>
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </section>

                  {likedLocationList.length >
                    0 && (

                    <div className="likedSection">

                      <h2>
                        ❤️ Мои лайки
                      </h2>

                      <div className="likedList">

                        {likedLocationList.map(
                          (location) => (

                            <button
                              key={
                                location.id
                              }
                              className="likedItem"
                              onClick={() =>
                                setSelectedLocation(
                                  location
                                )
                              }
                            >

                              <img
                                src={
                                  location.image
                                }
                                alt={
                                  location.title
                                }
                                onError={(
                                  event
                                ) => {
                                  event.currentTarget.src =
                                    FALLBACK_IMAGE;
                                }}
                              />

                              <div>

                                <div className="likedItemTitle">
                                  {
                                    location.title
                                  }
                                </div>

                                <div className="likedItemSub">
                                  ♥ Понравилось
                                </div>

                              </div>

                            </button>

                          )
                        )}

                      </div>

                    </div>

                  )}

                </>

              )}

            </section>

          )}

        </main>

        <nav className="bottomNav">

          <button
            className={
              active ===
              "home"
                ? "navButton active"
                : "navButton"
            }
            onClick={() =>
              setActive(
                "home"
              )
            }
          >
            <span>
              ⌂
            </span>
            Главная
          </button>

          <button
            className="navButton plus"
            onClick={() => {
              setEditingLocationId(null);
              setPreviewUrl("");
              setNewLocation({
                name: "", description: "", emoji: "📍", tags: "",
                rating: "5", moods: "Прогулка", address: "",
                latitude: "", longitude: "", imageFile: null,
              });
              setShowAddLocation(true);
            }}
          >
            +
          </button>

          <button
            className={
              active ===
              "profile"
                ? "navButton active"
                : "navButton"
            }
            onClick={() =>
              setActive(
                "profile"
              )
            }
          >
            <span>
              ○
            </span>
            Профиль
          </button>

        </nav>

        {showAddLocation && (

          <div
            className="modal"
            onClick={() =>
              setShowAddLocation(
                false
              )
            }
          >

            <div
              className="modalCard"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              <button
                className="modalClose"
                onClick={() =>
                  setShowAddLocation(
                    false
                  )
                }
              >
                ×
              </button>

              <div className="modalBody">

                <h2>
                  {editingLocationId ? "Редактировать локацию" : "Добавить локацию"}
                </h2>

                <input
                  className="modalInput"
                  placeholder="Название места"
                  value={
                    newLocation.name
                  }
                  onChange={(
                    event
                  ) =>
                    setNewLocation(
                      (current) => ({
                        ...current,
                        name:
                          event
                            .target
                            .value,
                      })
                    )
                  }
                />

                <textarea
                  className="modalTextarea"
                  placeholder="Описание"
                  value={
                    newLocation.description
                  }
                  onChange={(
                    event
                  ) =>
                    setNewLocation(
                      (current) => ({
                        ...current,
                        description:
                          event
                            .target
                            .value,
                      })
                    )
                  }
                />

                <input
                  className="modalInput"
                  placeholder="Эмодзи, например 🌿"
                  value={
                    newLocation.emoji
                  }
                  onChange={(
                    event
                  ) =>
                    setNewLocation(
                      (current) => ({
                        ...current,
                        emoji:
                          event
                            .target
                            .value,
                      })
                    )
                  }
                />

                <input
                  className="modalInput"
                  placeholder="Настроения через запятую (например: Романтика, Эстетика)"
                  value={newLocation.moods}
                  onChange={(event) =>
                    setNewLocation((current) => ({
                      ...current,
                      moods: event.target.value,
                    }))
                  }
                />

                <input
                  className="modalInput"
                  placeholder="Адрес места"
                  value={newLocation.address}
                  onChange={(event) =>
                    setNewLocation((current) => ({
                      ...current,
                      address: event.target.value,
                    }))
                  }
                />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <input
                    className="modalInput"
                    type="number"
                    step="any"
                    placeholder="Широта"
                    value={newLocation.latitude}
                    onChange={(event) =>
                      setNewLocation((current) => ({
                        ...current,
                        latitude: event.target.value,
                      }))
                    }
                  />
                  <input
                    className="modalInput"
                    type="number"
                    step="any"
                    placeholder="Долгота"
                    value={newLocation.longitude}
                    onChange={(event) =>
                      setNewLocation((current) => ({
                        ...current,
                        longitude: event.target.value,
                      }))
                    }
                  />
                </div>

                <input
                  className="modalInput"
                  placeholder="Теги через запятую"
                  value={
                    newLocation.tags
                  }
                  onChange={(
                    event
                  ) =>
                    setNewLocation(
                      (current) => ({
                        ...current,
                        tags:
                          event
                            .target
                            .value,
                      })
                    )
                  }
                />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <label className="photoPicker">
                    📷 Сделать фото
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handlePhotoSelect}
                    />
                  </label>
                  <label className="photoPicker">
                    ▧ Выбрать из галереи
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoSelect}
                    />
                  </label>
                </div>

                {previewUrl && (

                  <div className="photoPreview">

                    <img
                      src={
                        previewUrl
                      }
                      alt="Выбранное фото"
                    />

                  </div>

                )}

                <input
                  className="modalInput"
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  placeholder="Рейтинг"
                  value={
                    newLocation.rating
                  }
                  onChange={(
                    event
                  ) =>
                    setNewLocation(
                      (current) => ({
                        ...current,
                        rating:
                          event
                            .target
                            .value,
                      })
                    )
                  }
                />

                <button
                  className="darkButton"
                  style={{
                    width: "100%",
                  }}
                  onClick={
                    addLocation
                  }
                  disabled={
                    savingLocation
                  }
                >
                  {savingLocation
                    ? "Загружаем фото и сохраняем…"
                    : editingLocationId ? "Сохранить изменения" : "Добавить локацию"}
                </button>

              </div>

            </div>

          </div>

        )}

        {selectedLocation && (

          <div
            className="modal"
            onClick={() =>
              setSelectedLocation(
                null
              )
            }
          >

            <div
              className="modalCard"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              <button
                className="modalClose"
                onClick={() =>
                  setSelectedLocation(
                    null
                  )
                }
              >
                ×
              </button>

              <img
                className="modalImage"
                src={
                  selectedLocation.image
                }
                alt={
                  selectedLocation.title
                }
                onError={(
                  event
                ) => {
                  event.currentTarget.src =
                    FALLBACK_IMAGE;
                }}
              />

              <div className="modalBody">

                <div className="modalHeader">

                  <div>

                    <div className="emoji">
                      {
                        selectedLocation.emoji ||
                        "📍"
                      }
                    </div>

                    <h2>
                      {
                        selectedLocation.title
                      }
                    </h2>

                    {selectedLocation.rating && (
                      <strong>
                        ★{" "}
                        {
                          selectedLocation.rating
                        }
                      </strong>
                    )}

                  </div>

                  <button
                    className={
                      likedLocations[
                        selectedLocation.id
                      ]
                        ? "modalLike liked"
                        : "modalLike"
                    }
                    onClick={() =>
                      toggleLike(
                        selectedLocation.id
                      )
                    }
                  >
                    {likedLocations[
                      selectedLocation.id
                    ]
                      ? "♥"
                      : "♡"}
                  </button>

                </div>

                <p>
                  {
                    selectedLocation.description
                  }
                </p>

                <div className="modalTags">

                  {selectedLocation.tags.map(
                    (tag) => (
                      <span
                        key={
                          tag
                        }
                      >
                        #{tag}
                      </span>
                    )
                  )}

                </div>

                {myLocationIds.includes(selectedLocation.id) && (
                  <div className="cardActions" style={{ marginTop: 16 }}>
                    <button className="openButton" onClick={() => startEditingLocation(selectedLocation)}>Редактировать</button>
                    <button className="openButton" onClick={() => deleteLocation(selectedLocation)}>Удалить место</button>
                  </div>
                )}

                <button
                  className="darkButton"
                  style={{ width: "100%", marginTop: 18 }}
                  onClick={() => setShowCollectionPicker((value) => !value)}
                >
                  + Добавить в подборку
                </button>

                {showCollectionPicker && (
                  <div className="collectionPicker">
                    <strong>Выбери подборку</strong>
                    {collections.length === 0 ? (
                      <span style={{ color: "#817a72", fontSize: 12 }}>
                        Сначала создай подборку в профиле.
                      </span>
                    ) : (
                      collections.map((collection) => (
                        <button
                          key={collection.id}
                          onClick={() => addLocationToCollection(collection.id)}
                        >
                          {collection.name}
                          {collection.locationIds.includes(selectedLocation.id) ? " · уже добавлено" : ""}
                        </button>
                      ))
                    )}
                    <button onClick={() => {
                      setShowCollectionPicker(false);
                      setSelectedLocation(null);
                      setActive("profile");
                      setShowCollectionCreator(true);
                    }}>
                      + Создать новую подборку
                    </button>
                  </div>
                )}

              </div>

            </div>

          </div>

        )}

      </div>
    </>
  );
}

const root =
  document.getElementById(
    "root"
  );

if (!root) {
  throw new Error(
    "Root element not found"
  );
}

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
