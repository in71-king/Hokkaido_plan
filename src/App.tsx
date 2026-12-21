"use client";

import { useMemo, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Bath,
  Beer,
  BusFront,
  Camera,
  Check,
  ChevronRight,
  Clock3,
  ExternalLink,
  Hotel,
  MapPin,
  MoonStar,
  MountainSnow,
  Snowflake,
  Sparkles,
  TrainFront,
} from "lucide-react";

type PlanKey = "biei" | "otaru";
type RyokanKey = "takinoya" | "noguchi" | "hanayura" | "takimotokan" | "suizantei" | "furukawa" | "shogetsu" | "chalet" | "yuraku" | "mori" | "shiraito" | "shikishima" | "suirei" | "milione" | "view" | "exclamation" | "hatagoya" | "mahoroba" | "sekisuitei";
type OnsenRegion = "noboribetsu" | "jozankei";
const regionNames = {noboribetsu:"노보리베츠",jozankei:"조잔케이"};
const ryokanOfficial: Partial<Record<RyokanKey,string>> = {
  suizantei:"https://jozankei.jp/kr/hotel/suizantei/",
  furukawa:"https://jozankei.jp/kr/oneday/furukawa/",
  shogetsu:"https://jozankei.jp/kr/hotel/shougetsu-g/",
  chalet:"https://chaletivy.com/jozankei/",
  yuraku:"https://jozankei.jp/kr/hotel/yurakusoan/",
  mori:"https://jozankei.jp/kr/hotel/mori-no-uta/",
  shiraito:"https://jozankei.com/",
  milione:"https://www.milione.jp/ko/",
  view:"https://en.jozankeiview.com/spa/",
  exclamation:"https://www.kyuujitsu.com/facility/excl-hotel/",
  shikishima:"https://jozankei.jp/kr/hotel/shikishima-bettei/",
};
type RatingKey = "snow" | "quiet" | "onsen" | "room" | "food" | "access";

const agodaProperties: Record<string, string> = {
  "Noboribetsu Sekisuitei":"https://www.agoda.com/ko-kr/noboribetsu-sekisuitei/hotel/noboribetsu-jp.html",
  "Hatagoya Jozankei Shoten":"https://www.agoda.com/ko-kr/hatagoya-jozankei-shoten/hotel/usu-gun-jp.html",
  "Hotel Mahoroba":"https://www.agoda.com/ko-kr/hotel-mahoroba/hotel/noboribetsu-jp.html",
  "Yuraku Soan":"https://www.agoda.com/ko-kr/jozankei-yuraku-soan-kyoritsu-resort-h36834526/hotel/sapporo-jp.html",
  "Mori no Uta":"https://www.agoda.com/ko-kr/jozankei-tsuruga-resort-spa-mori-no-uta/hotel/sapporo-jp.html",
  "Yukyu no Yado Shiraito":"https://www.agoda.com/ko-kr/jozankei-onsen-yukyu-no-yado-shiraito-h93781389/hotel/sapporo-jp.html",
  "Jozankei Manseikaku Hotel Milione":"https://www.agoda.com/ko-kr/jozankei-manseikaku-hotel-milione/hotel/sapporo-jp.html",
  "Jozankei View Hotel":"https://www.agoda.com/ko-kr/jozankei-view-hotel/hotel/sapporo-jp.html",
  "Exclamation Hotel":"https://www.agoda.com/ko-kr/exclamation-hotel/hotel/sapporo-jp.html",
  "Shikishima Jozankei Bettei":"https://www.agoda.com/oishiiyado-shikishima-jozankei-bettei/hotel/default-city-km.html",
  "Executive Suite Suirei":"https://www.agoda.com/ko-kr/h59854749/hotel/sapporo-jp.html",
  "Jozankei Dai-ichi Hotel Suizantei":"https://www.agoda.com/ko-kr/jozankei-dai-ichi-hotel-suizantei-h9066263/hotel/sapporo-jp.html",
  "Nukumorino-Yado Furukawa":"https://www.agoda.com/ko-kr/nukumorino-yado-furukawa/hotel/sapporo-jp.html",
  "Shogetsu Grand Hotel":"https://www.agoda.com/ko-kr/shogetsu-grand-hotel/hotel/sapporo-jp.html",
  "Chalet Ivy Jozankei":"https://www.agoda.com/ko-kr/chalet-ivy-jozankei-h13349855/hotel/sapporo-jp.html",
  "Takinoya Noboribetsu":
    "https://www.agoda.com/ko-kr/takinoya/hotel/noboribetsu-jp.html",
  "Bourou Noguchi Noboribetsu":
    "https://www.agoda.com/ko-kr/boro-noguchi-noboribetsu-hotel/hotel/noboribetsu-jp.html",
  "Ryotei Hanayura":
    "https://www.agoda.com/ko-kr/ryotei-hanayura-h10564922/hotel/noboribetsu-jp.html",
  "Dai-ichi Takimotokan":
    "https://www.agoda.com/ko-kr/noboribetsu-onsen-dai-ichi-takimotokan/hotel/noboribetsu-jp.html",
  "JR Tower Hotel Nikko Sapporo":
    "https://www.agoda.com/ko-kr/jr-tower-hotel-nikko-sapporo/hotel/sapporo-jp.html",
  "Solaria Nishitetsu Hotel Sapporo":
    "https://www.agoda.com/ko-kr/solaria-nishitetsu-hotel-sapporo-h17024271/hotel/sapporo-jp.html",
  "Keio Plaza Hotel Sapporo":
    "https://www.agoda.com/ko-kr/keio-plaza-hotel-sapporo/hotel/sapporo-jp.html",
  "JR East Hotel Mets Sapporo":
    "https://www.agoda.com/ko-kr/jr-east-hotel-mets-sapporo-h10567516/hotel/sapporo-jp.html",
};
const dates = ["2027-01-19", "2027-01-20", "2027-01-21", "2027-01-22", "2027-01-23"];
const addDays = (date: string, days: number) => {
  const d = new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};
const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const shortDate = (date: string) => "1." + Number(date.slice(-2));
const dateLabel = (date: string) => shortDate(date) + " " +
  ["SUN","MON","TUE","WED","THU","FRI","SAT"][new Date(date).getUTCDay()];
const tourUrl = "https://www.klook.com/ko/activity/79418-japan-hokkaido-biei-furano-bus-tour/";
const nightTourUrl = "https://www.klook.com/ko/activity/250230-11am-departure-biei-furano-day-to-night-tour-blue-pond-ningle/";
const jozankeiAccess = "https://jozankei.jp/kr/access/";
const yukitouro = "https://jozankei.jp/en/event/yukitouro2027/";
const agodaSearch = (
  name: string,
  _city: string,
  checkIn: string,
  checkOut: string,
) =>
  `${agodaProperties[name]}?checkIn=${checkIn}&checkOut=${checkOut}&los=${daysBetween(checkIn, checkOut)}&rooms=1&adults=3&children=0`;
const blogReviews: Record<string, string> = {
  "하타고야 조잔케이 쇼텐":"https://www.trvlogue.com/ko/sapporo-jozankei-hatagoya-ryokan",
  "호텔 마호로바":"https://blog.naver.com/flojiny_se/224435046417",
  "노보리베츠 세키스이테이 (석수정)":"https://blog.naver.com/35_yed/224142146589",
  "조잔케이 만세이카쿠 호텔 밀리오네":"https://blog.naver.com/goldmonji2/224150552881",
  "조잔케이 뷰 호텔":"https://blog.naver.com/bigkingcat/224509235784",
  "조잔케이 유라쿠 소안":"https://travel.heejungkim.com/ko/jozankei-yuraku-soan/",
  "누쿠모리노 야도 후루카와": "https://blog.naver.com/uiland_travel/224431287820",
  "Takinoya Noboribetsu": "https://blog.naver.com/kiha16/224071595642",
  "Bourou Noguchi Noboribetsu":
    "https://blog.naver.com/po718/224272402738",
  "Ryotei Hanayura": "https://blog.naver.com/heartseon/224372519496",
  "Dai-ichi Takimotokan": "https://blog.naver.com/tourchun80/224516920489",
  "온센쿄 타키노야": "https://blog.naver.com/kiha16/224071595642",
  "보로 노구치 노보리베츠": "https://blog.naver.com/po718/224272402738",
  "료테이 하나유라": "https://blog.naver.com/heartseon/224372519496",
  "다이이치 타키모토칸": "https://blog.naver.com/tourchun80/224516920489",
  "JR Tower Hotel Nikko Sapporo":
    "https://blog.naver.com/hong010827/224368653114",
  "Solaria Nishitetsu Hotel Sapporo":
    "https://blog.naver.com/aruaur/224392862737",
  "Keio Plaza Hotel Sapporo": "https://blog.naver.com/vnvns45/224389052351",
  "JR East Hotel Mets Sapporo": "https://blog.naver.com/zzzz_z_z/224374250991",
  "비에이 겨울투어": "https://blog.naver.com/urreal/224003599736",
  "비에이 겨울 원데이투어": "https://blog.naver.com/urreal/224003599736",
  "삿포로 맥주박물관": "https://blog.naver.com/tokyo_flim/224374637098",
  "노보리베츠 지옥계곡": "https://blog.naver.com/chreic/224387654566",
  "오타루 당일치기": "https://blog.naver.com/jellaby__me/224364624900",
};
const naverReview = (query: string) => {
  const match = Object.keys(blogReviews).find((key) =>
    query.toLowerCase().includes(key.toLowerCase()),
  );
  return match ? blogReviews[match] : undefined;
};

const googleMap = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const sapporoWalkRoute =
  "https://www.google.com/maps/dir/?api=1&origin=Former+Hokkaido+Government+Office&destination=Odori+Park+Sapporo&waypoints=Sapporo+Clock+Tower&travelmode=walking";

const plans = {
  biei: {
    label: "비에이 설경형",
    kicker: "광활한 설원",
    summary: "홋카이도다운 대설원을 하루에 압축",
    image:
      "https://www.jrhokkaido.co.jp/global/chinese/travel/furanobiei/images/img_course_3b.jpg",
    stats: ["대표 설경 5.0", "야경 4.0", "휴양 3.0", "피로 높음"],
    recommendation: "풍경과 사진이 여행의 최우선일 때",
  },
  otaru: {
    label: "오타루 휴양형",
    kicker: "눈·운하·가스등",
    summary: "고즈넉한 거리와 겨울 야경을 천천히",
    image:
      "https://images.microcms-assets.io/assets/9ddb6a4f099f4480954974ab36bc8ef1/9b1adce328ee4e70a8667508fe5035b1/hokkaidohuyu7.jpg",
    stats: ["대표 설경 4.0", "야경 5.0", "휴양 4.0", "피로 보통"],
    recommendation: "이번 여행 컨셉에 조금 더 어울리는 선택",
  },
} as const;

const sharedDays = {
  day1: {
    title: "신치토세공항 → 삿포로",
    subtitle: "첫날의 중심은 겨울 일루미네이션",
    intensity: "가벼움",
    icon: Snowflake,
    blocks: [
      ["도착 후", "JR 쾌속 에어포트", "신치토세공항 → 삿포로역 · 약 37~40분"],
      ["15:00 전후", "호텔 체크인 · 휴식", "삿포로역 주변 숙소 권장"],
      [
        "16:00–17:30",
        "가벼운 시내 산책",
        "홋카이도청 구 본청사 → 시계탑 → 오도리공원",
      ],
      [
        "해질 무렵",
        "삿포로 화이트 일루미네이션",
        "역전 거리·아카렌가·아카프라 조명 · 오도리 행사장은 종료",
      ],
      ["저녁", "삿포로에서 저녁", "체력이 남으면 스스키노 네온 거리까지"],
      ["선택 · 20시 전", "나카지마공원 Snowfish", "1/9–28 한정 조명 · 도심 산책을 대신할 수 있음"],
    ],
    details: {
      "가벼운 시내 산책": {
        description:
          "붉은 벽돌 청사에서 시계탑을 지나 오도리공원으로 내려오는 짧은 도심 산책입니다. 눈길에서는 평소보다 5~10분 여유를 두세요.",
        route: {
          href: sapporoWalkRoute,
          stops: [
            {
              name: "홋카이도청 구 본청사",
              description: "붉은 벽돌 서양식 청사와 눈 덮인 정원",
              walk: "도보 약 10분",
              href: googleMap("Former Hokkaido Government Office"),
            },
            {
              name: "삿포로 시계탑",
              description: "1878년 지어진 삿포로의 역사적 시계탑",
              walk: "도보 약 8분",
              href: googleMap("Sapporo Clock Tower"),
            },
            {
              name: "오도리공원",
              description: "도심을 가로지르는 공원과 TV타워 전망",
              walk: "도착",
              href: googleMap("Odori Park Sapporo"),
            },
          ],
        },
      },
      "삿포로 화이트 일루미네이션": {
        description:
          "역전 거리(2/11까지), 아카렌가(2/28까지), 아카프라·역 남쪽 광장(3/14까지)의 조명을 감상합니다. 오도리 조명은 12/25 종료됩니다.",
        map: googleMap("Sapporo Kita 3-jo Plaza Akapla"),
        official: "https://www.sapporo.travel/white-illumination/",
      },
      "삿포로에서 저녁": {
        description:
          "저녁 식사 뒤 체력이 남으면 스스키노의 네온 거리와 겨울 도심 풍경을 가볍게 산책하세요.",
        map: googleMap("Susukino Crossing Sapporo"),
      },
      "나카지마공원 Snowfish": {
        description: "눈 덮인 나카지마공원에서 겨울 조명을 감상하는 선택 일정입니다. 첫날 피곤하면 생략하세요.",
        map: googleMap("Nakajima Park Sapporo"),
        official: "https://www.sapporo.travel/white-illumination/event/illumination/nakajima/",
      },
    },
    note: "도착 시간과 적설 상황에 맞춰 산책 구간은 과감히 줄이고, 일루미네이션 야경에 에너지를 남겨두세요. 선택: 나카지마공원 Snowfish 조명(1/9–28, 20시까지).",
  },
  day3: {
    title: "삿포로 → 노보리베츠",
    subtitle: "맥주 한 잔 뒤, 료칸에서 멈추는 날",
    intensity: "여유",
    icon: Bath,
    blocks: [
      ["아침", "느긋한 조식 · 체크아웃", "큰 짐은 호텔 보관 후 이동"],
      ["11:00 전후", "삿포로 맥주박물관", "유료 관람 및 시음 · 징기스칸 점심 선택"],
      [
        "13:30 전후",
        "삿포로역 출발",
        "특급열차 약 1시간 15분 + 노보리베츠온천행 버스 약 15분",
      ],
      ["15:30–16:00", "료칸 체크인", "이후 외부 관광 없음"],
      ["저녁", "설경 노천온천 · 석식", "온천 → 석식 → 휴식 → 다시 온천"],
    ],
    details: {
      "삿포로 맥주박물관": {
        description:
          "2026년 7월부터 유료 관람 방식입니다. 붉은 벽돌 건물에서 삿포로 맥주의 역사와 양조 문화를 둘러봅니다. 시음 예정이라면 이후 이동은 JR과 버스를 이용하세요.",
        map: googleMap("Sapporo Beer Museum"),
        review: blogReviews["삿포로 맥주박물관"],
        official: "https://sapporo-bier-garten.jp/other/museum/",
      },
    },
    note: "시음이 포함되는 날이므로 차량 이동보다 JR·버스 조합이 자연스럽습니다.",
  },
  day4: {
    title: "노보리베츠 → 신치토세공항",
    subtitle: "온천의 여운을 남긴 채 귀국",
    intensity: "가벼움",
    icon: TrainFront,
    blocks: [
      ["아침", "료칸 조식 · 오전 온천", "체크아웃 전 마지막 온천"],
      ["10:00 전후", "지옥계곡 산책", "짧은 구간만 · 노면 결빙 주의"],
      ["출발 3.5시간 전", "공항 이동", "버스 또는 JR 조합 · 환승 여유 확보"],
      ["출국", "신치토세공항", "식사와 기념품 시간을 넉넉히"],
    ],
    details: {
      "지옥계곡 산책": {
        description:
          "노보리베츠 온천의 원천이 솟는 화산 계곡입니다. 겨울에는 설경과 수증기가 겹치지만 결빙 구간이 있어 짧게 걷는 편이 안전합니다.",
        map: googleMap("Jigokudani Noboribetsu"),
        review: blogReviews["노보리베츠 지옥계곡"],
      },
    },
    note: "항공편 시간이 이르면 지옥계곡 산책을 생략하고 료칸에서 바로 출발하는 편이 안전합니다.",
  },
};

const day2 = {
  biei: {
    title: "비에이·후라노 설경 원데이 투어",
    subtitle: "약 10–12시간 · 버스 이동 약 5–6시간",
    intensity: "높음",
    icon: BusFront,
    booking: tourUrl,
    bookingLabel: "Klook 인디고트래블 · 한국인 가이드 동행",
    alternateBooking: nightTourUrl,
    bookingRequired: true,
    review: blogReviews["비에이 겨울투어"],
    blocks: [
      ["07:40", "삿포로역 북광장 미팅", "인디고트래블 · 한국인 가이드 · 왕복 버스"],
      ["10:30", "패치워크로드", "차창에서 설원 감상"],
      ["10:40", "비에이역 점심", "준페이 예약 옵션 · 식사 별도"],
      ["12:15", "크리스마스트리", "눈 덮인 언덕 사진"],
      ["13:00", "탁신관", "비에이 풍경 사진 갤러리"],
      ["13:50", "사계채의 언덕", "설원 감상"],
      ["14:40", "흰수염폭포", "폭포와 눈 덮인 계곡"],
      ["18:00–18:30", "삿포로 귀환", "교통·기상에 따라 변경"],
    ],
    note: "한국인 가이드 포함이 명시된 인디고트래블 상품의 대표 겨울 일정입니다. 청의호수·닝구르테라스 야경이 중요하면 아래 흰그림자투어(한국어 안내, 11시 출발·약 10.5시간)를 선택하세요. 두 상품 모두 여행일 출발 여부와 실제 코스를 예약 전 확인하세요.",
  },
  otaru: {
    title: "삿포로 → 오타루 → 삿포로",
    subtitle: "눈 덮인 거리와 푸른 운하 야경",
    intensity: "보통",
    icon: MoonStar,
    blocks: [
      ["09:30–10:00", "삿포로 출발", "JR 쾌속 약 33–40분"],
      [
        "11:00",
        "삼각시장 또는 스시 점심",
        "혼잡하면 시장 대신 예약 가능한 스시집",
      ],
      [
        "13:00–16:00",
        "사카이마치 거리",
        "기타이치 글라스 · 르타오 카페 · 오래된 건물 산책",
      ],
      ["해질 무렵", "오타루 운하", "가스등이 켜지는 블루아워부터 천천히"],
      ["17:00 이후", "오타루 블루 카날", "11/1–1/31 · 일몰부터 22:30까지 푸른 조명"],
      ["저녁", "오타루에서 저녁", "혼잡을 피하려면 늦은 시간 또는 예약"],
      ["20:00 전후", "삿포로 귀환", "JR 운행 상황 확인 · 약 35–50분"],
    ],
    review: blogReviews["오타루 당일치기"],
    details: {
      "삼각시장 또는 스시 점심": {
        description:
          "오타루역 바로 옆의 작은 시장입니다. 해산물 덮밥으로 빠르게 점심을 해결하기 좋지만, 혼잡하면 예약 가능한 스시집으로 전환하세요.",
        map: googleMap("Sankaku Market Otaru"),
      },
      "사카이마치 거리": {
        description:
          "석조 상점과 유리공예점, 디저트 가게가 이어지는 오타루의 핵심 산책 거리입니다. 상점이 비교적 일찍 닫으므로 낮에 먼저 둘러보세요.",
        map: googleMap("Sakaimachi Street Otaru"),
        review: blogReviews["오타루 당일치기"],
      },
      "오타루 운하": {
        description:
          "옛 창고와 가스등이 이어지는 오타루의 대표 풍경입니다. 해 질 무렵 도착해 푸른 시간대부터 야경까지 천천히 보는 일정이 좋습니다.",
        map: googleMap("Otaru Canal"),
        review: blogReviews["오타루 당일치기"],
      },
      "오타루 블루 카날": {
        description:
          "운하를 푸른 조명으로 물들이는 겨울 블루 카날을 감상합니다. 가스등과 눈 덮인 창고가 어우러집니다.",
        map: googleMap("Otaru Canal"),
        official: "https://otaru.gr.jp/citizen/winter-bluecanal-2026",
      },
    },
    note: "1월 하순 일몰은 약 16:30입니다. 블루 카날과 가스등 야경을 천천히 즐기세요.",
  },
};

const jozankeiDays = {
  arrival: {
    ...sharedDays.day3,
    title: "삿포로 → 조잔케이",
    subtitle: "계곡 설경과 조용한 온천 마을",
    blocks: [
      ["아침", "느긋한 조식 · 체크아웃", "큰 짐은 호텔 보관 후 이동"],
      ["11:00 전후", "삿포로 맥주박물관", "유료 관람·시음 · 징기스칸 점심 선택"],
      ["13:30 전후", "조잔케이행 버스", "삿포로역 직행 카파라이너 약 60분(예약) 또는 지하철·버스 약 70분"],
      ["15:00–16:00", "료칸 체크인", "설경 온천 · 예약 플랜에 따른 석식 · 휴식"],
      ["18:00–21:30 선택", "New Yukitouro 2027", "1/20–2/28 · 숙박객 초대권으로 신사 야간 관람 가능"],
    ],
    details: {
      ...sharedDays.day3.details,
      "조잔케이행 버스": {description:"삿포로역 호쿠렌빌딩 앞 27번 정류장 직행편은 사전 예약제입니다. 료칸 송영버스도 숙소별 사전 확인하세요.",map:googleMap("Hokuren Building Sapporo"),official:jozankeiAccess},
      "New Yukitouro 2027": {description:"조잔케이 신사와 온천 거리의 새로운 겨울 조명 행사. 신사 구역은 숙박객 전용으로 숙소에서 초대권을 받아야 합니다. 마지막 입장 21:15, 악천후 시 취소 가능. 가이세키 시간과 겹치면 생략하세요.",map:googleMap("Jozankei Shrine"),official:yukitouro},
    },
    note:"온천 휴식 우선. 야간 조명은 선택입니다. 삿포로 출발 버스와 료칸 송영은 미리 예약하세요.",
  },
  departure: {
    ...sharedDays.day4,
    title:"조잔케이 → 신치토세공항",
    blocks:[
      ["아침","료칸 조식 · 오전 온천","체크아웃 전 여유로운 휴식"],
      ["선택","조잔 원천공원 산책","온천가 짧은 산책 · 후타미 현수교 겨울 통행 정지"],
      ["항공편 4–5시간 전","공항 이동","버스→삿포로역→JR 약 100–120분 + 환승 및 적설 여유"],
      ["출국","신치토세공항","국제선 출발 2–3시간 전 도착 권장"],
    ],
    details:{
      "조잔 원천공원 산책":{description:"온천수와 족욕 시설이 있는 온천 마을 공원. 개방 및 노면 상태가 좋을 때만 짧게 산책하세요.",map:googleMap("Jozankei Gensen Park"),official:"https://jozankei.jp/kr/spot/104/"},
      "공항 이동":{description:"카파라이너 또는 노선버스 후 삿포로역에서 쾌속 에어포트로 환승. 마코마나이역 경유 공항버스도 가능하나 시간이 더 걸릴 수 있습니다.",official:jozankeiAccess},
    },
    note:"조잔케이는 공항 직행 JR이 없습니다. 오전 항공편이라면 산책을 생략하고 일찍 출발하세요.",
  },
};
const ratings: Record<RyokanKey, Record<RatingKey, number>> = {
  sekisuitei:{snow:5,quiet:3,onsen:4,room:3,food:4,access:3},
  hatagoya:{snow:4,quiet:4,onsen:4,room:3,food:4,access:4},
  mahoroba:{snow:4,quiet:3,onsen:5,room:4,food:4,access:4},
  yuraku:{snow:5,quiet:4,onsen:5,room:5,food:5,access:4},
  mori:{snow:5,quiet:4,onsen:4,room:4,food:4,access:4},
  shiraito:{snow:4,quiet:5,onsen:4,room:3,food:4,access:4},
  milione:{snow:4,quiet:3,onsen:4,room:4,food:4,access:5},
  view:{snow:5,quiet:2,onsen:5,room:3,food:4,access:4},
  exclamation:{snow:4,quiet:4,onsen:4,room:5,food:4,access:4},
  shikishima:{snow:5,quiet:5,onsen:4,room:4,food:5,access:4},
  suirei:{snow:5,quiet:4,onsen:4,room:5,food:5,access:4},
  furukawa: {snow:5,quiet:5,onsen:5,room:4,food:5,access:5},
  suizantei: {snow:5,quiet:4,onsen:5,room:5,food:5,access:4},
  shogetsu: {snow:5,quiet:4,onsen:4,room:4,food:5,access:5},
  chalet: {snow:5,quiet:5,onsen:5,room:5,food:5,access:4},
  takinoya: { snow: 5, quiet: 5, onsen: 5, room: 5, food: 5, access: 4 },
  noguchi: { snow: 4, quiet: 5, onsen: 5, room: 5, food: 4, access: 3 },
  hanayura: { snow: 4, quiet: 4, onsen: 4, room: 4, food: 4, access: 4 },
  takimotokan: { snow: 4, quiet: 3, onsen: 5, room: 4, food: 3, access: 5 },
};

const ryokans: Record<
  RyokanKey,
  {
    name: string;
    jp: string;
    tag: string;
    intro: string;
    best: string;
    price: string;
    agoda: string;
  }
> = {
  sekisuitei:{name:"노보리베츠 세키스이테이 (석수정)",jp:"登別 石水亭",tag:"숲 설경 · 가성비 추천",intro:"7층 전망 노천탕에서 눈 덮인 숲을 감상할 수 있는 온천 호텔. 2026년 1월 실제 숙박 후기에서 눈 덮인 나무와 다람쥐를 보며 온천을 즐긴 경험을 확인했습니다. 조·석식 뷔페와 일본식 객실이 실용적입니다.",best:"설경 노천탕과 합리적인 가격을 우선할 때 · 지옥계곡과는 다소 떨어져 있고 일부 객실은 흡연 가능",price:"중",agoda:"Noboribetsu Sekisuitei"},
  hatagoya:{name:"하타고야 조잔케이 쇼텐",jp:"旅籠屋 定山渓商店",tag:"가성비 · 산 전망 노천탕",intro:"산과 자연을 바라보는 야외 노천탕과 다다미 객실. 석식은 가이세키가 아닌 야키니쿠이며, 무료 송영버스는 사전 확인이 필요합니다.",best:"합리적인 가격에 온천 휴식 · 성인 3명에게 20㎡는 다소 좁을 수 있음",price:"중",agoda:"Hatagoya Jozankei Shoten"},
  mahoroba:{name:"호텔 마호로바",jp:"ホテルまほろば",tag:"다양한 노천온천 · 금연 다다미",intro:"31가지 욕탕과 넓은 노천탕을 갖춘 대형 온천 호텔. 실제 겨울 숙박 후기에서는 지하 2층 노천탕의 개방감과 설경을 높게 평가했습니다. 남녀 교대 시간에 따라 이용 가능한 층이 달라집니다.",best:"여러 온천을 즐기고 넓은 일본식 객실에서 쉬고 싶을 때",price:"고가",agoda:"Hotel Mahoroba"},
  takinoya: {
    name: "온센쿄 타키노야",
    jp: "滝乃家",
    tag: "최우선 추천",
    intro:
      "30실 규모의 숲속 전통 료칸. 설경 노천온천, 조용한 객실, 가이세키와 서비스의 완성도가 가장 고른 선택.",
    best: "전통적인 일본 고급 료칸이 여행의 하이라이트일 때",
    price: "고가",
    agoda: "Takinoya Noboribetsu",
  },
  noguchi: {
    name: "보로 노구치 노보리베츠",
    jp: "望楼NOGUCHI登別",
    tag: "모던 럭셔리",
    intro:
      "성인 중심의 조용한 스위트형 숙소. 공용 야외 노천탕과 넓은 객실, 와요 가이세키가 강점입니다. 2026년 2월 숙박 후기에서 겨울 공용 노천탕 이용과 객실 욕조의 설산 전망을 확인했습니다. 객실 온천은 창을 열 수 있는 전망 욕조이며 야외 전용 노천탕은 아닙니다.",
    best: "전통미보다 넓은 객실과 현대적 럭셔리를 원할 때",
    price: "고가",
    agoda: "Bourou Noguchi Noboribetsu",
  },
  hanayura: {
    name: "료테이 하나유라",
    jp: "旅亭花ゆら",
    tag: "균형형",
    intro:
      "전통 료칸 감성과 가격의 균형이 좋고 일부 객실에 전용 노천탕이 있는 차분한 선택.",
    best: "타키노야보다 예산을 낮추되 전통 료칸 감성을 지키고 싶을 때",
    price: "중상",
    agoda: "Ryotei Hanayura",
  },
  takimotokan: {
    name: "다이이치 타키모토칸",
    jp: "第一滝本館",
    tag: "온천 집중형",
    intro:
      "지옥계곡 바로 앞 대형 온천 호텔. 다양한 온천수와 거대한 대욕장이 강점입니다. 2026년 12월 실제 숙박 후기에서 눈 내리는 노천탕과 사슴을 본 경험을 확인했습니다. 고즈넉함은 상대적으로 약합니다.",
    best: "숙소의 정적보다 온천 종류와 지옥계곡 접근성이 중요할 때",
    price: "중",
    agoda: "Dai-ichi Takimotokan",
  },
  furukawa:{name:"누쿠모리노 야도 후루카와",jp:"ぬくもりの宿 ふる川",tag:"전통 감성 추천",intro:"나무의 온기와 고즈넉한 민예풍 공간, 노천탕과 가족탕을 갖춘 전통 료칸. 온천 마을 중심에서 조용히 쉬기 좋습니다.",best:"정겨운 일본 전통 료칸과 설경을 원할 때",price:"고가",agoda:"Nukumorino-Yado Furukawa"},
  suizantei:{name:"다이이치 호텔 스이잔테이",jp:"定山渓第一寶亭留 翠山亭",tag:"온천·객실 추천",intro:"독자적인 세 원천, 별채 모리노 온천과 일부 전용 노천탕·히노키탕 객실. 가이세키와 온천 중심 휴식에 적합합니다.",best:"온천을 다양하게 즐기고 넓은 객실을 원할 때",price:"고가",agoda:"Jozankei Dai-ichi Hotel Suizantei"},
  shogetsu:{name:"쇼게츠 그랜드 호텔",jp:"章月グランドホテル",tag:"계곡 전망",intro:"1934년 창업. 전 객실과 대욕장·노천탕이 계곡을 향하고 제철 가이세키가 강점입니다.",best:"객실과 온천에서 겨울 계곡을 감상하고 싶을 때",price:"중상",agoda:"Shogetsu Grand Hotel"},
  chalet:{name:"샬레 아이비 조잔케이",jp:"シャレーアイビー定山渓",tag:"최상급 럭셔리",intro:"26개 스위트 전 객실에 천연온천이 있는 고급 료칸형 호텔. 설경 전망, 대욕장·노천탕, 제철 가이세키와 모던한 디자인이 강점입니다.",best:"객실 프라이버시와 최고급 휴식 · 성인 3인 엑스트라베드 가능 객실",price:"최고가",agoda:"Chalet Ivy Jozankei"},
  yuraku:{name:"조잔케이 유라쿠 소안",jp:"定山渓 ゆらく草庵",tag:"전용 온천 추천",intro:"전 객실 천연온천 욕조, 다다미 복도, 노천탕과 무료 대절탕 4곳. 현대적인 일본 료칸에서 설경과 식사를 즐기기 좋습니다.",best:"가족 3명이 넓은 트리플 객실과 온천을 함께 즐길 때",price:"고가",agoda:"Yuraku Soan"},
  mori:{name:"츠루가 리조트 모리노우타",jp:"定山渓鶴雅リゾートスパ 森の謌",tag:"숲속 휴양",intro:"숲을 주제로 한 54실 리조트. 노천탕과 라운지, 뷔페 또는 샤부샤부 코스가 장점입니다.",best:"가이세키보다 식사 선택 폭과 자연 속 휴식을 원할 때",price:"중상",agoda:"Mori no Uta"},
  shiraito:{name:"유큐노야도 시라이토",jp:"悠久の宿 白糸",tag:"Agoda 공실 확인 · 반노천탕",intro:"소박한 전통 온천 여관. 원천 방류식 온천과 일본식 식사, 반노천탕을 즐길 수 있습니다. 지붕과 가림막이 있는 구조라 탁 트인 계곡 설경은 기대하기 어렵습니다.",best:"조용한 전통 감성과 합리적인 가격을 원할 때 · 설경 전망은 제한적",price:"중",agoda:"Yukyu no Yado Shiraito"},
  milione:{name:"조잔케이 만세이카쿠 호텔 밀리오네",jp:"定山渓万世閣ホテルミリオーネ",tag:"균형 추천 · 노천탕",intro:"산과 정원을 바라보는 노천탕과 넓은 대욕장을 갖춘 대형 온천 호텔. 2026년 1월 한국인 숙박 후기에서 겨울 노천탕과 다다미 객실, 뷔페 경험을 확인했습니다.",best:"설경 온천과 식사, 가격의 균형을 중시할 때",price:"중",agoda:"Jozankei Manseikaku Hotel Milione"},
  view:{name:"조잔케이 뷰 호텔",jp:"定山渓ビューホテル",tag:"설경 전망 · 대형 온천",intro:"16층 옥상 전망 노천탕과 지하 대욕장 노천탕이 강점. 2026년 12월 한국어 숙박 후기에서 겨울 노천탕 경험을 확인했습니다. 가족 단위 손님이 많은 대형 리조트이며 옥상 노천탕은 남녀 교대 시간 확인이 필요합니다.",best:"설경 노천탕과 가격을 우선할 때 · 조용한 료칸 감성은 약함",price:"중",agoda:"Jozankei View Hotel"},
  exclamation:{name:"엑스클라메이션 호텔",jp:"エクスクラメーションホテル",tag:"소규모 · 코스 석식",intro:"현대적인 소규모 온천 호텔. 산 전망 객실과 코스 석식, 라운지가 강점이며 인접 스이잔테이 대욕장도 이용할 수 있습니다. 예약 객실의 전용 노천탕은 확인되지 않았습니다.",best:"넓은 객실과 조용한 식사·온천 휴식 · 노천은 인접 료칸 이용 조건 확인",price:"중상",agoda:"Exclamation Hotel"},
  shikishima:{name:"시키시마 조잔케이 별저",jp:"敷島定山渓別邸",tag:"계곡 은신처 추천",intro:"도요히라강 계곡가의 조용한 숙소. 노천탕과 홋카이도산 소고기를 중심으로 한 일·양식 창작 가이세키가 매력입니다.",best:"작고 고즈넉한 료칸과 식사를 중시할 때",price:"중상",agoda:"Shikishima Jozankei Bettei"},
  suirei:{name:"이그제큐티브 스위트 스이레이",jp:"エグゼクティブスイート翠嶺",tag:"전망 · 현대식 럭셔리",intro:"조잔케이 뷰 호텔 내 33실 프리미엄 구역. 넓은 스위트와 전용 라운지, 일식 가이세키 또는 일본식 프렌치 코스. 독립 소형 료칸은 아닙니다.",best:"넓은 객실과 고층 설경 전망, 수준 높은 석식을 원할 때",price:"고가",agoda:"Executive Suite Suirei"},
};

type Availability = {price:string; detail:string; dinner:string};
const jozankeiAvailability: Record<string, Partial<Record<RyokanKey,Availability>>> = {
  "2027-01-21":{
    hatagoya:{price:"₩394,235",detail:"일본식 금연 객실 20㎡ · 요이불 4개 · 공용 욕실 · 조·석식 · 잔여 1실",dinner:"야키니쿠 석식"},
    yuraku:{price:"₩1,314,686",detail:"다다미 콰드러플룸 49㎡ · 싱글 침대 4개 · 자연 전망 · 조·석식 · 잔여 1실",dinner:"가이세키 석식"},
    milione:{price:"₩359,828",detail:"일본식 객실 · 성인 3명 · 조·석식 뷔페 · 잔여 1실",dinner:"뷔페 석식"},
    view:{price:"₩303,052",detail:"일본식 금연 객실 35㎡ · 요이불 5개 · 자연 전망 · 조·석식 뷔페 · 예약 가능",dinner:"뷔페 석식"},
  },
  "2027-01-22":{
    hatagoya:{price:"₩394,970",detail:"일본식 금연 객실 20㎡ · 요이불 4개 · 공용 욕실 · 조·석식 · 잔여 1실",dinner:"야키니쿠 석식"},
    milione:{price:"₩360,530",detail:"일본식 객실 · 성인 3명 · 조·석식 뷔페 · 잔여 1실",dinner:"뷔페 석식"},
    view:{price:"₩303,604",detail:"일본식 금연 객실 35㎡ · 요이불 5개 · 자연 전망 · 조·석식 뷔페 · 예약 가능",dinner:"뷔페 석식"},
  },
};
const noboribetsuAvailability: typeof jozankeiAvailability = {
  "2027-01-21":{
    takimotokan:{price:"₩628,691",detail:"서관 스탠다드 일본식 26㎡ · 산 전망 · 조·석식 · 잔여 1실",dinner:"예약 플랜 석식"},
    noguchi:{price:"₩1,255,547",detail:"럭셔리 금연 스위트 100㎡ · 산 전망 · 조·석식 · 무료 취소 플랜 · 잔여 1실 / 흡연 가능 스위트 ₩1,135,431 (1실)",dinner:"와요 가이세키 석식"},
    mahoroba:{price:"₩1,035,305",detail:"일본식 금연 콰드러플룸 34㎡ · 조·석식 · 잔여 5실 / 전용 노천탕 스위트 ₩1,877,364 (1실)",dinner:"예약 플랜 석식"},
    sekisuitei:{price:"₩371,128",detail:"일본식 객실 · 성인 3명 · 조·석식 · 무료 취소 플랜 · 잔여 1실",dinner:"예약 플랜 석식"},
  },
  "2027-01-22":{
    takimotokan:{price:"₩639,796",detail:"서관 스탠다드 일본식 26㎡ · 산 전망 · 조·석식 · 잔여 1실",dinner:"예약 플랜 석식"},
    noguchi:{price:"₩1,172,734",detail:"일본·서양식 럭셔리 스위트 100㎡ · 산 전망 온천 욕조 · 흡연 가능 객실 · 조·석식 · 잔여 1실",dinner:"와요 가이세키 석식"},
    mahoroba:{price:"₩1,005,619",detail:"일본식 금연 콰드러플룸 34㎡ · 조·석식 · 잔여 5실 / 전용 노천탕 스위트 ₩1,872,462 (1실)",dinner:"예약 플랜 석식"},
    sekisuitei:{price:"₩294,882",detail:"일본식 흡연 가능 객실 17㎡ · 요이불 4개 · 조·석식 · 무료 취소 플랜 · 잔여 1실",dinner:"예약 플랜 석식"},
  },
};

const sapporoHotels = [
  ["JR Tower Hotel Nikko Sapporo", "역 직결 · 전망과 편의 최상", "프리미엄"],
  ["Solaria Nishitetsu Hotel Sapporo", "신축감 · 대욕장 · 균형", "중상"],
  ["Keio Plaza Hotel Sapporo", "트리플 선택 폭 · 안정적", "중상"],
  ["JR East Hotel Mets Sapporo", "역 북쪽 · 실용적이고 간결", "중"],
];

function Stars({ value }: { value: number }) {
  return (
    <span className="stars" aria-label={`${value}점`}>
      {"★".repeat(value)}
      <span>{"★".repeat(5 - value)}</span>
    </span>
  );
}

function DayCard({
  day,
  selectedRyokan,
  onOpenRyokan,
}: {
  day: any;
  selectedRyokan?: string;
  onOpenRyokan?: () => void;
}) {
  const Icon = day.icon;
  const n = day.number;
  return (
    <AccordionItem value={day.date} className="day-card">
      <AccordionTrigger className="day-trigger">
        <div className="day-number">
          <span>{day.date.split(" ")[0]}</span>
          <small>DAY {n}</small>
        </div>
        <div className="day-icon">
          <Icon size={20} />
        </div>
        <div className="day-title">
          <h3>{day.title}</h3>
          <p>{day.subtitle}</p>
          {selectedRyokan && (
            <Badge variant="outline">선택 료칸 · {selectedRyokan}</Badge>
          )}
          {day.bookingRequired && (
            <Badge className="booking-required">사전 예약 필수</Badge>
          )}
        </div>
        <Badge className={`intensity intensity-${day.intensity}`}>
          강도 {day.intensity}
        </Badge>
      </AccordionTrigger>
      <AccordionContent className="day-content">
        <div className="schedule-list">
          {day.blocks.map((b: string[], i: number) => {
            const detail = day.details?.[b[1]];
            return (
              <div className="schedule-row" key={i}>
                <time>{b[0]}</time>
                <div>
                  <strong>{b[1]}</strong>
                  <p>{b[2]}</p>
                  {detail && (
                    <details className="place-detail">
                      <summary>장소 자세히 보기</summary>
                      <div className="place-detail-body">
                        <p>{detail.description}</p>
                        {detail.route && (
                          <div className="walk-map" aria-label="도보 동선 지도">
                            <div className="walk-map-head">
                              <span>도보 동선 지도</span>
                              <a
                                href={detail.route.href}
                                target="_blank"
                                rel="noreferrer"
                              >
                                전체 경로 <ExternalLink size={13} />
                              </a>
                            </div>
                            <div className="route-line">
                              {detail.route.stops.map(
                                (stop: any, stopIndex: number) => (
                                  <div className="route-stop" key={stop.name}>
                                    <a
                                      href={stop.href}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      <MapPin size={16} />
                                      <span>{stop.name}</span>
                                    </a>
                                    {stop.description && <small>{stop.description}</small>}
                                    {stopIndex <
                                      detail.route.stops.length - 1 && (
                                      <small>{stop.walk}</small>
                                    )}
                                  </div>
                                ),
                              )}
                            </div>
                          </div>
                        )}
                        <div className="place-links">
                          {detail.map && (
                            <a
                              href={detail.map}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <MapPin size={14} /> Google Maps{" "}
                              <ExternalLink size={12} />
                            </a>
                          )}
                          {detail.official && (<a href={detail.official} target="_blank" rel="noreferrer">공식 안내 <ExternalLink size={12} /></a>)}
                          {detail.review && (
                            <a
                              href={detail.review}
                              target="_blank"
                              rel="noreferrer"
                            >
                              한국어 방문 후기 <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      </div>
                    </details>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="day-note">
          <Sparkles size={17} />
          {day.note}
        </div>
        {day.booking && (
          <a
            className="tour-link"
            href={day.booking}
            target="_blank"
            rel="noreferrer"
          >
            <BusFront size={17} />
            <span>
              <strong>{day.bookingLabel}</strong>
              <small>여행일 {day.date} · 출발일·한국어 안내·취소 조건 확인</small>
            </span>
            <ExternalLink size={15} />
          </a>
        )}
        {day.alternateBooking && <a className="tour-link" href={day.alternateBooking} target="_blank" rel="noreferrer"><MoonStar size={17}/><span><strong>대안 · 흰그림자투어 한국어 가이드 야경 코스</strong><small>11:00 출발 · 약 10시간 30분 · 청의호수·닝구르테라스 조명</small></span><ExternalLink size={15}/></a>}
        {day.review && (
          <a
            className="day-review-link"
            href={day.review}
            target="_blank"
            rel="noreferrer"
          >
            <Camera size={16} /> 한국어 여행 후기에서 실제 동선 보기{" "}
            <ExternalLink size={13} />
          </a>
        )}
        {onOpenRyokan && (
          <Button onClick={onOpenRyokan} className="mt-4">
            료칸 선택으로 이동 <ChevronRight size={16} />
          </Button>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}

export default function Home() {
  const [plan, setPlan] = useState<PlanKey>("biei");
  const [start, setStart] = useState(dates[0]);
  const [end, setEnd] = useState(dates[4]);
  const nights = daysBetween(start, end);
  const both = nights === 4;
  const ryokanIn = addDays(end, -1);
  const [region,setRegion] = useState<OnsenRegion>("noboribetsu");
  const [regionSelection,setRegionSelection] = useState<Record<OnsenRegion,RyokanKey>>({noboribetsu:"takimotokan",jozankei:"hatagoya"});
  const availability = (region === "jozankei" ? jozankeiAvailability : noboribetsuAvailability)[ryokanIn];
  const activeKeys = Object.keys(availability) as RyokanKey[];
  const ryokan = activeKeys.includes(regionSelection[region]) ? regionSelection[region] : activeKeys[0];
  const setRyokan = (key:RyokanKey) => setRegionSelection(prev=>({...prev,[region]:key}));
  const arrival = region === "jozankei" ? jozankeiDays.arrival : sharedDays.day3;
  const chosen = ryokans[ryokan];
  const selectedArrival = {...arrival, blocks:arrival.blocks.map(b=>b[1]==="료칸 체크인" ? [b[0],b[1],`${chosen.name} · ${availability[ryokan]?.price} · ${availability[ryokan]?.dinner}`] : b), details:{...arrival.details,"료칸 체크인":{description:`${chosen.intro} ${availability[ryokan]?.detail}`,map:googleMap(chosen.agoda),review:naverReview(chosen.name)}}};
  const itinerary = [sharedDays.day1, day2[plan], ...(both ? [day2[plan === "biei" ? "otaru" : "biei"]] : []), ...(region === "jozankei" ? [selectedArrival,jozankeiDays.departure] : [selectedArrival, sharedDays.day4])]
    .map((day, i) => ({...day, date: dateLabel(addDays(start,i)), number: i+1}));
  const changeStart = (date: string) => { setStart(date); if (date === dates[1]) setEnd(dates[4]); };
  const changeEnd = (date: string) => { setEnd(date); if (date === dates[3]) setStart(dates[0]); };
  const selected = useMemo(() => ryokans[ryokan], [ryokan]);
  const goRyokan = () =>
    document.getElementById("ryokan")?.scrollIntoView({ behavior: "smooth" });
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top">
          <Snowflake size={18} />
          <span>HOKKAIDO · 2027</span>
        </a>
        <div className="trip-meta">
          <span>{shortDate(start)}—{shortDate(end)}</span>
          <span>{nights}박 {nights+1}일</span>
          <span>성인 3명</span>
        </div>
      </header>
      <section id="top" className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">WINTER JOURNEY PLANNER</p>
          <h1>
            홋카이도의 겨울,
            <br />
            어떤 속도로 머물까요?
          </h1>
          <p>
            1월 하순의 설경과 온천. 날짜에 따라 비에이·오타루 중 하나 또는 두 곳 모두를 골라보세요.
          </p>
        </div>
        <div className="calendar-panel">
          <div className="calendar-heading"><div><p className="eyebrow">TRAVEL DATES</p><h2>2027년 1월</h2></div><strong>{nights}박 {nights+1}일 · 성인 3명</strong></div>
          <p>출발일과 귀국일을 선택하세요. 가능한 세 가지 조합(19–22일, 19–23일, 20–23일)에 맞춰 자동 조정됩니다.</p>
          <div className="calendar-grid">
            {dates.map((date,i) => <div key={date} className={date >= start && date <= end ? "in-range" : ""}>
              <small>{["화","수","목","금","토"][i]}</small><strong>{19+i}</strong>
              {i < 2 && <button type="button" aria-pressed={start === date} onClick={()=>changeStart(date)}>출발</button>}
              {i > 2 && <button type="button" aria-pressed={end === date} onClick={()=>changeEnd(date)}>귀국</button>}
              {i === 2 && <small>여행</small>}
            </div>)}
          </div>
          <div className="calendar-summary">삿포로 {shortDate(start)}–{shortDate(ryokanIn)} ({nights-1}박) · {regionNames[region]} {shortDate(ryokanIn)}–{shortDate(end)} (1박)</div>
          <div className="calendar-summary">{both ? "비에이와 오타루 모두 포함 · 아래에서 방문 순서를 선택" : "비에이 또는 오타루 중 한 곳 선택"}</div>
        </div>
        <div className="plan-switch" role="tablist" aria-label="여행안 선택">
          {(Object.keys(plans) as PlanKey[]).map((key) => {
            const p = plans[key];
            return (
              <button
                key={key}
                role="tab"
                aria-selected={plan === key}
                className={`plan-option ${plan === key ? "active" : ""}`}
                onClick={() => setPlan(key)}
              >
                <img
                  src={p.image}
                  alt={
                    key === "biei"
                      ? "비에이의 겨울 설원"
                      : "겨울 오타루 운하 야경"
                  }
                />
                <span className="image-shade" />
                <div className="plan-option-copy">
                  <small>{p.kicker}</small>
                  <strong>{both ? (key === "biei" ? "비에이 먼저" : "오타루 먼저") : p.label}</strong>
                  <p>{p.summary}</p>
                  <div className="mini-stats">
                    {p.stats.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </div>
                {plan === key && (
                  <span className="selected-mark">
                    <Check size={15} /> {both ? "먼저 방문" : "선택됨"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className="onsen-selector calendar-panel">
          <div className="calendar-heading"><div><p className="eyebrow">ONSEN DESTINATION</p><h2>마지막 밤의 온천 지역</h2></div><strong>{regionNames[region]} · {selected.name}</strong></div>
          <div className="onsen-options" role="group" aria-label="온천 지역 선택">
            <button aria-pressed={region==="noboribetsu"} onClick={()=>setRegion("noboribetsu")}><Bath size={20}/><strong>노보리베츠</strong><span>유황천 · 지옥계곡 · JR+버스 약 90분</span></button>
            <button aria-pressed={region==="jozankei"} onClick={()=>setRegion("jozankei")}><MountainSnow size={20}/><strong>조잔케이</strong><span>계곡 설경 · 겨울 조명 · 삿포로 직행버스 약 60분</span></button>
          </div>
          <p>{region==="jozankei"?"삿포로 접근이 편하고 계곡 속 설경과 여유에 강점. 공항 이동은 환승이 필요합니다.":"다양한 온천수와 화산 풍경이 강점. 공항 이동 동선도 비교적 짧습니다."}</p>
        </div>
        <div className="current-choice">
          <div>
            <span className="pulse-dot" />
            현재 선택
          </div>
          <strong>{both ? "비에이 + 오타루" : plans[plan].label}</strong>
          <p>{both ? "두 곳 모두 방문 · 순서를 바꿀 수 있습니다." : plans[plan].recommendation}</p>
        </div>
      </section>
      <section className="wrap section snow-section">
        <div className="section-head"><div><p className="eyebrow">SNOW OUTLOOK · 2026.12.20</p><h2>1월 설경, 기대해도 될까?</h2></div><p>기상청 관측 기준 · 여행 당일 예보가 아닙니다.</p></div>
        <div className="snow-panel">
          <p><strong>비에이·후라노, 오타루와 조잔케이는 설경을 기대할 만합니다.</strong> 조잔케이 인근 고가네유(小金湯)는 12월 20일 적설 43cm로 평년(37cm)의 116%이며, 1월 21일 평년 적설도 80cm입니다. 노보리베츠는 적설 편차가 커 료칸 설경은 확신하기 어렵습니다.</p>
          <div className="table-shell"><Table><TableHeader><TableRow><TableHead>지역</TableHead><TableHead>12/20 적설</TableHead><TableHead>같은 날 평년</TableHead><TableHead>1/21 평년</TableHead></TableRow></TableHeader><TableBody>
          {([["삿포로",23,24,58],["오타루",34,31,75],["비에이",34,32,52],["후라노",37,29,51],["조잔케이(고가네유)",43,37,80],["노보리베츠",0,10,39]] as const).map(([name,actual,normal,jan])=><TableRow key={name}><TableCell>{name}</TableCell><TableCell>{actual} cm</TableCell><TableCell>{normal} cm</TableCell><TableCell>{jan} cm</TableCell></TableRow>)}
          </TableBody></Table></div>
          <p>관측소 기준 일최심적설입니다. 조잔케이는 인근 고가네유 기상청 관측값(평년 1991–2020년)을 사용했으며, 실제 온천 마을의 적설은 삿포로시 조잔케이 관측 그래프에서 확인할 수 있습니다. 노보리베츠도 온천 마을과 관측소의 고도·기상은 다를 수 있습니다. 1월 기온 전망은 평년 수준 가능성이 가장 높지만, 실제 적설과 기상은 출발 1주 전 다시 확인하세요. 강설·강풍 시 JR 지연이나 투어 취소가 생길 수 있습니다.</p>
          <div className="place-links"><a href="https://www.data.jma.go.jp/sapporo/tenki/kansoku/amedasrank/indexmxsncarea.html" target="_blank" rel="noreferrer">일본 기상청 적설 현황 <ExternalLink size={12}/></a><a href="https://www.data.jma.go.jp/stats/data/mdrr/snc_rct/alltable/mxsncarea1220.html" target="_blank" rel="noreferrer">12/20 관측 자료 <ExternalLink size={12}/></a><a href="https://www.data.jma.go.jp/stats/etrn/view/nml_amd_d.php?block_no=0034&day=&month=1&prec_no=14&view=&year=" target="_blank" rel="noreferrer">고가네유 1월 평년 적설 <ExternalLink size={12}/></a><a href="https://www.city.sapporo.jp/s084/132812.html" target="_blank" rel="noreferrer">조잔케이 마을 적설 그래프 <ExternalLink size={12}/></a><a href="https://www.jma.go.jp/bosai/season/" target="_blank" rel="noreferrer">계절 전망 <ExternalLink size={12}/></a><a href="https://www.biei-hokkaido.jp/ko/28186" target="_blank" rel="noreferrer">청의호수 조명 <ExternalLink size={12}/></a></div>
        </div>
      </section>
      <section className="wrap section" id="itinerary">
        <div className="section-head">
          <div>
            <p className="eyebrow">ITINERARY</p>
            <h2>{nights}박 {nights+1}일 타임라인</h2>
          </div>
          <p>날짜를 펼치면 시간, 이동, 활동과 강도를 확인할 수 있습니다.</p>
        </div>
        <Accordion
          type="multiple"
          key={start+end+plan+region}
          defaultValue={itinerary.slice(1,-1).map(day=>day.date)}
          className="timeline"
        >
          {itinerary.map((day,i)=><DayCard key={day.date} day={day} selectedRyokan={i===itinerary.length-2 ? selected.name : undefined} onOpenRyokan={i===itinerary.length-2 ? goRyokan : undefined}/> )}
        </Accordion>
      </section>
      <section className="section section-dark" id="ryokan">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <p className="eyebrow">{region === "jozankei" ? "JOZANKEI" : "NOBORIBETSU"} · NIGHT {nights}</p>
              <h2>하룻밤의 결을 고르세요</h2>
            </div>
            <p>카드를 선택하면 DAY {nights} 일정에 바로 반영됩니다.</p>
          </div>
          <div className="price-notice"><strong>12.21 Agoda 공실 확인 · {shortDate(ryokanIn)}–{shortDate(end)} · {activeKeys.length}곳</strong> 성인 3명 / 객실 1개 / 조·석식 포함. 한국어 개인 숙박 후기와 야외 노천탕이 있는 숙소 중 해당 날짜에 판매 객실을 확인한 곳만 표시합니다. 예약 시점에 가격·공실이 바뀔 수 있습니다.</div>
          <div className="ryokan-grid">
            {activeKeys.map((key) => {
              const r = ryokans[key];
              const available = availability[key];
              return (
                <Card
                  key={key}
                  className={`ryokan-card ${ryokan === key ? "chosen" : ""}`}
                  onClick={() => setRyokan(key)}
                >
                  <button className="card-select" aria-label={`${r.name} 선택`}>
                    <span className="radio">
                      {ryokan === key && <Check size={14} />}
                    </span>
                    <Badge>{r.tag}</Badge>
                  </button>
                  <div className="jp">{r.jp}</div>
                  <h3>{r.name}</h3>
                  <p>{r.intro}</p>
                  <div className="quick-ratings">
                    <span>
                      설경 <Stars value={ratings[key].snow} />
                    </span>
                    <span>
                      온천 <Stars value={ratings[key].onsen} />
                    </span>
                    <span>
                      고요 <Stars value={ratings[key].quiet} />
                    </span>
                  </div>
                  <div className="best-for">
                    <small>이런 경우에</small>
                    {r.best}
                  </div>
                  <div className="price-status">
                    <Clock3 size={15} />
                    <span>{shortDate(ryokanIn)}–{shortDate(end)} · 성인 3명 · {available ? <><strong>{available.price}</strong> (1박 총액 · Agoda)</> : `가격대 ${r.price} · 공실 미확인`}</span>
                  </div>
                  {available && <div className="best-for"><small>확인된 예약 플랜</small>{available.detail}</div>}
                  <div className="card-links">
                    <a
                      href={agodaSearch(r.agoda,"10799",ryokanIn,end)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Agoda 가격·객실 확인 <ExternalLink size={14} />
                    </a>
                    {naverReview(r.name) && <a href={naverReview(r.name)} target="_blank" rel="noreferrer" onClick={(e)=>e.stopPropagation()}>한국 블로그 후기 <ExternalLink size={14}/></a>}
                    {ryokanOfficial[key] && <a href={ryokanOfficial[key]} target="_blank" rel="noreferrer" onClick={(e)=>e.stopPropagation()}>공식 숙소 안내 <ExternalLink size={14}/></a>}
                  </div>
                </Card>
              );
            })}
          </div>
          <div className="price-notice">
            <strong>요금 안내</strong> 2026년 12월 21일 아고다에서 확인한 조·석식 포함 성인 3명 1박 총액(표시 세금·수수료 포함)입니다. 별도 현지 숙박세·입욕세, 취소 규정, 할인 조건은 예약 화면에서 확인하세요. 실제 예약을 보장하지 않습니다.
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-head">
          <div>
            <p className="eyebrow">RYOKAN MATRIX</p>
            <h2>{regionNames[region]} 료칸 한눈 비교</h2>
          </div>
          <p>설경·온천·고즈넉함을 우선한 여행 계획용 상대 평가입니다.</p>
        </div>
        <div className="table-shell">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>료칸</TableHead>
                <TableHead>설경</TableHead>
                <TableHead>온천</TableHead>
                <TableHead>고즈넉함</TableHead>
                <TableHead>객실</TableHead>
                <TableHead>음식</TableHead>
                <TableHead>{region==="jozankei" ? "온천가 접근" : "지옥계곡"}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activeKeys.map((key) => (
                <TableRow
                  key={key}
                  className={key === ryokan ? "row-selected" : ""}
                  onClick={() => setRyokan(key)}
                >
                  <TableCell>
                    <strong>{ryokans[key].name}</strong>
                    {key === ryokan && <Badge>선택</Badge>}
                  </TableCell>
                  {(
                    [
                      "snow",
                      "onsen",
                      "quiet",
                      "room",
                      "food",
                      "access",
                    ] as RatingKey[]
                  ).map((k) => (
                    <TableCell key={k}>
                      <Stars value={ratings[key][k]} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
      <section className="section comparison-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">FINAL COMPARISON</p>
              <h2>{both ? "두 풍경, 각각 다른 매력" : "둘째 날이 여행의 인상을 바꿉니다"}</h2>
            </div>
          </div>
          <div className="compare-grid">
            <article
              className={plan === "biei" ? "active" : ""}
              onClick={() => setPlan("biei")}
            >
              <div className="compare-top">
                <MountainSnow />
                <div>
                  <small>후보 1</small>
                  <h3>비에이 설경형</h3>
                </div>
              </div>
              <dl>
                <div>
                  <dt>대표 설경</dt>
                  <dd>
                    <Stars value={5} />
                  </dd>
                </div>
                <div>
                  <dt>겨울 야경</dt>
                  <dd>
                    <Stars value={4} />
                  </dd>
                </div>
                <div>
                  <dt>고즈넉함</dt>
                  <dd>
                    <Stars value={3} />
                  </dd>
                </div>
                <div>
                  <dt>휴양</dt>
                  <dd>
                    <Stars value={3} />
                  </dd>
                </div>
                <div>
                  <dt>이동 피로</dt>
                  <dd>높음 · 버스 5–6시간</dd>
                </div>
              </dl>
              <p>광활한 홋카이도 설원이 최우선이라면</p>
              <Button variant={plan === "biei" ? "default" : "outline"}>
                {both ? "비에이 먼저" : "비에이로 선택"}
              </Button>
            </article>
            
            <article
              className={plan === "otaru" ? "active" : ""}
              onClick={() => setPlan("otaru")}
            >
              <div className="compare-top">
                <MoonStar />
                <div>
                  <small>후보 2</small>
                  <h3>오타루 휴양형</h3>
                </div>
              </div>
              <dl>
                <div>
                  <dt>대표 설경</dt>
                  <dd>
                    <Stars value={4} />
                  </dd>
                </div>
                <div>
                  <dt>겨울 야경</dt>
                  <dd>
                    <Stars value={5} />
                  </dd>
                </div>
                <div>
                  <dt>고즈넉함</dt>
                  <dd>
                    <Stars value={5} />
                  </dd>
                </div>
                <div>
                  <dt>휴양</dt>
                  <dd>
                    <Stars value={4} />
                  </dd>
                </div>
                <div>
                  <dt>이동 피로</dt>
                  <dd>보통 · JR 왕복</dd>
                </div>
              </dl>
              <p>설경, 오래된 거리, 야경을 여유롭게 즐기고 싶다면</p>
              <Button variant={plan === "otaru" ? "default" : "outline"}>
                {both ? "오타루 먼저" : "오타루로 선택"}
              </Button>
            </article>
          </div>
        </div>
      </section>
      <section className="wrap section utility-grid">
        <article className="info-card car">
          <div className="info-icon">
            <Snowflake />
          </div>
          <p className="eyebrow">TRANSPORT</p>
          <h2>렌터카가 필요할까?</h2>
          <strong>이번 일정에는 권장하지 않습니다.</strong>
          <ul>
            <li>1월 압설·블랙아이스 위험</li>
            <li>적설로 시내 주차와 교통 불편</li>
            <li>삿포로–오타루 JR, 노보리베츠 JR·버스, 조잔케이 직행버스 이용 가능</li>
            <li>비에이는 겨울 원데이 버스투어 이용 가능</li>
            <li>맥주박물관 시음 시 운전 불가</li>
          </ul>
          <p className="subtle">
            겨울 홋카이도 운전 경험이 충분한 경우에만 별도로 고려하세요.
          </p>
        </article>
        <article className="info-card">
          <div className="info-icon">
            <Hotel />
          </div>
          <p className="eyebrow">SAPPORO · NIGHT 1–{nights-1}</p>
          <h2>삿포로역 주변 숙소</h2>
          <p>
            공항·오타루·온천 지역 이동을 위해 역 도보권을 기본 위치로
            추천합니다.
          </p>
          <div className="hotel-list">
            {sapporoHotels.map((h) => (
              <div key={h[0]}>
                <div>
                  <strong>{h[0]}</strong>
                  <span>
                    {h[1]} · 가격대 {h[2]}
                  </span>
                </div>
                <span className="hotel-links">
                  <a
                    href={agodaSearch(h[0], "3434", start, ryokanIn)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Agoda <ExternalLink size={13} />
                  </a>
                  <a
                    href={naverReview(`2026 ${h[0]} 삿포로 후기`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    한국 후기 <ExternalLink size={13} />
                  </a>
                </span>
              </div>
            ))}
          </div>
          <p className="subtle">
            조회 조건: {shortDate(start)}–{shortDate(ryokanIn)} · {nights-1}박 · 성인 3명 · 객실 1개. 트리플 가능
            객실 재고를 확인하세요.
          </p>
        </article>
      </section>
      <section className="wrap references">
        <p className="eyebrow">PLACES & REVIEWS</p>
        <h2>장소별 참고 링크</h2>
        <p className="subtle">한국 블로그 후기는 개별 글로 연결됩니다. 료칸의 실제 숙박 후기는 각 카드와 타임라인의 체크인 항목에서 확인할 수 있습니다.</p>
        <div className="reference-grid">
          {[
            [
              "삿포로 화이트 일루미네이션",
              "역전 거리·아카렌가·아카프라",
              "https://www.sapporo.travel/white-illumination/",
              "",
            ],
            [
              "비에이 겨울투어",
              "설원·청의호수·흰수염폭포",
              tourUrl,
              "2026 비에이 겨울 원데이투어 후기",
            ],
            [
              "오타루 블루 카날",
              "1/31까지 · 일몰~22:30",
              "https://otaru.gr.jp/citizen/winter-bluecanal-2026",
              "오타루 당일치기",
            ],
            [
              "삿포로 맥주박물관",
              "관람·시음·징기스칸",
              "https://sapporo-bier-garten.jp/other/museum/",
              "2026 삿포로 맥주박물관 후기",
            ],
            ...(region==="jozankei" ? [["조잔케이 겨울 조명","1/20–2/28 · 숙박객 신사 야간 관람",yukitouro,""],["조잔케이 교통","삿포로 직행버스·공항 환승",jozankeiAccess,""],["조잔 원천공원","온천가 가벼운 산책","https://jozankei.jp/kr/spot/104/",""]] : [[
              "노보리베츠 지옥계곡",
              "귀국일 짧은 설경 산책",
              "https://noboribetsu-spa.jp/en/spot/spot0034/",
              "2026 노보리베츠 지옥계곡 겨울 후기",
            ]]),
          ].map((x) => (
            <article key={x[0]}>
              <div>
                <MapPin size={18} />
                <strong>{x[0]}</strong>
              </div>
              <p>{x[1]}</p>
              <span>
                <a href={x[2]} target="_blank" rel="noreferrer">
                  공식·예약 <ExternalLink size={13} />
                </a>
                {x[3] && <a href={naverReview(x[3])} target="_blank" rel="noreferrer">한국 후기 <ExternalLink size={13} /></a>}
              </span>
            </article>
          ))}
        </div>
      </section>
      <footer>
        <div className="wrap">
          <div>
            <Snowflake size={18} />
            <strong>HOKKAIDO · JAN 2027</strong>
          </div>
          <p>
            운행시간·축제 프로그램·숙박요금은 출발 전 공식 채널에서 다시
            확인하세요.
          </p>
          <div className="footer-icons">
            <TrainFront />
            <Beer />
            <Bath />
            <Camera />
          </div>
        </div>
      </footer>
    </main>
  );
}

