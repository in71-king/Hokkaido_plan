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
type RyokanKey = "takinoya" | "noguchi" | "hanayura" | "takimotokan";
type RatingKey = "snow" | "quiet" | "onsen" | "room" | "food" | "access";

const agodaProperties: Record<string, string> = {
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
const tourUrl = "https://www.klook.com/activity/210810-sapporo-biei-shirogane-blue-pond-winter-illumination-tour/";
const agodaSearch = (
  name: string,
  _city: string,
  checkIn: string,
  checkOut: string,
) =>
  `${agodaProperties[name]}?checkIn=${checkIn}&checkOut=${checkOut}&los=${daysBetween(checkIn, checkOut)}&rooms=1&adults=3&children=0`;
const blogReviews: Record<string, string> = {
  "Takinoya Noboribetsu": "https://blog.naver.com/kiha16/224071595642",
  "Bourou Noguchi Noboribetsu":
    "https://blog.naver.com/key_collector/224335015552",
  "Ryotei Hanayura": "https://blog.naver.com/heartseon/224372519496",
  "Dai-ichi Takimotokan": "https://blog.naver.com/hug387/224364348140",
  "온센쿄 타키노야": "https://blog.naver.com/kiha16/224071595642",
  "보로 노구치 노보리베츠": "https://blog.naver.com/key_collector/224335015552",
  "료테이 하나유라": "https://blog.naver.com/heartseon/224372519496",
  "다이이치 타키모토칸": "https://blog.naver.com/hug387/224364348140",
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
          "저녁 식사 뒤 체력이 남으면 스스키노 네온 거리를 산책하세요. 얼음축제는 2월 개최로 이번 일정에는 없습니다.",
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
      ["저녁", "설경 노천온천 · 가이세키", "온천 → 석식 → 휴식 → 다시 온천"],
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
    bookingLabel: "Klook 한국어 지원 가이드 · 겨울 라이트업 투어",
    bookingRequired: true,
    review: blogReviews["비에이 겨울투어"],
    blocks: [
      ["10:30 전후", "삿포로 출발", "연결된 Klook 상품 예시 · 비에이까지 약 2.5–3시간"],
      [
        "오후",
        "패치워크로드 · 크리스마스트리",
        "차창과 지정 포인트에서 광활한 설원 감상",
      ],
      ["점심", "이동 중 또는 현지", "투어별 포함 여부 확인"],
      [
        "오후",
        "청의호수 · 흰수염폭포",
        "빙결·적설 상태에 따라 색감과 동선 변동",
      ],
      [
        "늦은 오후",
        "사계채의 언덕 또는 후라노",
        "설경 체험지 · 투어별 코스 상이",
      ],
      [
        "해질 무렵",
        "닝구르테라스 또는 라이트업",
        "운영·기상에 따라 대체될 수 있음",
      ],
      ["21:40 전후", "삿포로 귀환", "복귀 약 2–2.5시간 · 상품에 따라 다름"],
    ],
    note: "대표 코스 예시이며 실제 방문지·시간은 예약 상품에 따라 다릅니다. 청의호수 1월 조명은 17–21시. 한국어 지원 여부와 선택 날짜의 출발 여부를 예약 전 확인하세요.",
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
          "눈빛거리 축제 대신 운하를 푸른 조명으로 물들이는 겨울 블루 카날을 감상합니다. 가스등과 눈 덮인 창고가 어우러집니다.",
        map: googleMap("Otaru Canal"),
        official: "https://otaru.gr.jp/citizen/winter-bluecanal-2026",
      },
    },
    note: "1월 하순 일몰은 약 16:30입니다. 눈빛거리(2/6–13)는 불참이지만 블루 카날과 가스등 야경을 천천히 즐기세요.",
  },
};

const ratings: Record<RyokanKey, Record<RatingKey, number>> = {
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
      "성인 중심의 조용한 스위트형 숙소. 넓은 객실과 프라이버시, 현대적인 디자인을 선호할 때 강함.",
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
      "지옥계곡 바로 앞 대형 온천 호텔. 다양한 온천수와 거대한 대욕장이 강점이며, 고즈넉함은 상대적으로 약함.",
    best: "숙소의 정적보다 온천 종류와 지옥계곡 접근성이 중요할 때",
    price: "중",
    agoda: "Dai-ichi Takimotokan",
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
  const itinerary = [sharedDays.day1, day2[plan], ...(both ? [day2[plan === "biei" ? "otaru" : "biei"]] : []), sharedDays.day3, sharedDays.day4]
    .map((day, i) => ({...day, date: dateLabel(addDays(start,i)), number: i+1}));
  const changeStart = (date: string) => { setStart(date); if (date === dates[1]) setEnd(dates[4]); };
  const changeEnd = (date: string) => { setEnd(date); if (date === dates[3]) setStart(dates[0]); };
  const [ryokan, setRyokan] = useState<RyokanKey>("takinoya");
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
      <aside className="festival-alert" aria-label="2027 겨울 축제 일정">
        <div className="wrap festival-alert-inner">
          <div className="festival-alert-title">
            <Sparkles size={18} />
            <span>이번 휴가의 핵심</span>
          </div>
          <a
            href="https://www.sapporo.travel/ko/event/event-list/sapporo_snow_festival/"
            target="_blank"
            rel="noreferrer"
          >
            <strong>삿포로 눈축제</strong>
            <span>2027.2.4–2.11</span>
              <Badge>여행 기간 외</Badge>
          </a>
          <a
            href="https://www.sapporo.travel/ko/event/event-list/otaru-snow-light-path/"
            target="_blank"
            rel="noreferrer"
          >
            <strong>오타루 눈빛거리</strong>
            <span>2027.2.6–2.13</span>
            <Badge>여행 기간 외</Badge>
          </a>
          <p>
            1월 19–23일에는 두 축제 모두 열리지 않습니다. 대신 삿포로 화이트 일루미네이션과 오타루 블루 카날을 즐길 수 있습니다.
          </p>
        </div>
      </aside>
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
          <div className="calendar-summary">삿포로 {shortDate(start)}–{shortDate(ryokanIn)} ({nights-1}박) · 노보리베츠 {shortDate(ryokanIn)}–{shortDate(end)} (1박)</div>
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
          <p><strong>비에이·후라노와 오타루는 설경을 기대할 만합니다.</strong> 12월 20일 기준 이미 평년 수준 이상의 눈이 쌓인 곳이 많습니다. 노보리베츠는 적설 편차가 커 료칸 설경은 확신하기 어렵습니다.</p>
          <div className="table-shell"><Table><TableHeader><TableRow><TableHead>지역</TableHead><TableHead>12/20 적설</TableHead><TableHead>같은 날 평년</TableHead><TableHead>1/21 평년</TableHead></TableRow></TableHeader><TableBody>
          {([["삿포로",23,24,58],["오타루",34,31,75],["비에이",34,32,52],["후라노",37,29,51],["노보리베츠",0,10,39]] as const).map(([name,actual,normal,jan])=><TableRow key={name}><TableCell>{name}</TableCell><TableCell>{actual} cm</TableCell><TableCell>{normal} cm</TableCell><TableCell>{jan} cm</TableCell></TableRow>)}
          </TableBody></Table></div>
          <p>관측소 기준 일최심적설입니다. 노보리베츠 온천 마을과 관측소의 고도·기상은 다를 수 있습니다. 1월 기온 전망은 평년 수준 가능성이 가장 높지만, 실제 적설과 기상은 출발 1주 전 다시 확인하세요. 강설·강풍 시 JR 지연이나 투어 취소가 생길 수 있습니다.</p>
          <div className="place-links"><a href="https://www.data.jma.go.jp/sapporo/tenki/kansoku/amedasrank/indexmxsncarea.html" target="_blank" rel="noreferrer">일본 기상청 적설 현황 <ExternalLink size={12}/></a><a href="https://www.jma.go.jp/bosai/season/" target="_blank" rel="noreferrer">계절 전망 <ExternalLink size={12}/></a><a href="https://www.biei-hokkaido.jp/ko/28186" target="_blank" rel="noreferrer">청의호수 조명 <ExternalLink size={12}/></a></div>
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
          key={start+end+plan}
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
              <p className="eyebrow">NOBORIBETSU · NIGHT {nights}</p>
              <h2>하룻밤의 결을 고르세요</h2>
            </div>
            <p>카드를 선택하면 DAY {nights} 일정에 바로 반영됩니다.</p>
          </div>
          <div className="ryokan-grid">
            {(Object.keys(ryokans) as RyokanKey[]).map((key) => {
              const r = ryokans[key];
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
                    <span>{shortDate(ryokanIn)}–{shortDate(end)} · 성인 3명 · 가격대 {r.price}</span>
                  </div>
                  <div className="card-links">
                    <a
                      href={agodaSearch(r.agoda,"10799",ryokanIn,end)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Agoda 가격·객실 확인 <ExternalLink size={14} />
                    </a>
                    <a
                      href={naverReview(`2026 노보리베츠 ${r.name} 후기`)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      한국 후기 <ExternalLink size={14} />
                    </a>
                  </div>
                </Card>
              );
            })}
          </div>
          <div className="price-notice">
            <strong>요금 안내</strong> 조회 조건은 {shortDate(ryokanIn)}–{shortDate(end)}, 객실 1개, 성인
            3명입니다. 아고다는 로그인·객실 타입·식사·세금 포함 여부에 따라
            요금이 달라지며 현재 장기 예약 재고가 미노출될 수 있어, 숫자를
            고정하지 않고 해당 숙소의 실시간 확인 링크를 연결합니다. 날짜와 인원은 예약 화면에서 다시 확인하세요.
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-head">
          <div>
            <p className="eyebrow">RYOKAN MATRIX</p>
            <h2>료칸 한눈 비교</h2>
          </div>
          <p>이 여행의 핵심인 설경·온천·고즈넉함을 우선해 보세요.</p>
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
                <TableHead>지옥계곡</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(Object.keys(ryokans) as RyokanKey[]).map((key) => (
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
            <li>삿포로–오타루–노보리베츠 JR·버스 연결 양호</li>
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
            공항·오타루·노보리베츠 이동을 위해 역 도보권을 기본 위치로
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
        <p className="subtle">한국 후기 링크는 기존에 조사한 개별 네이버 블로그 글입니다. 외부 접근 제한으로 이번 수정에서 본문을 다시 확인하지 못했습니다.</p>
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
            [
              "노보리베츠 지옥계곡",
              "귀국일 짧은 설경 산책",
              "https://noboribetsu-spa.jp/en/spot/spot0034/",
              "2026 노보리베츠 지옥계곡 겨울 후기",
            ],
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

