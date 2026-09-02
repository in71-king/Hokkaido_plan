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
    "https://www.agoda.com/ko-kr/jr-east-hotel-mets-sapporo/hotel/sapporo-jp.html",
};
const agodaSearch = (
  name: string,
  _city: string,
  checkIn: string,
  checkOut: string,
) =>
  `${agodaProperties[name]}?checkIn=${checkIn}&checkOut=${checkOut}&los=${checkIn === "2027-02-10" ? 2 : 1}&rooms=1&adults=3&children=0`;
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
  "삿포로 눈축제": "https://blog.naver.com/bongbung_0519/224380555829",
  "비에이 겨울투어": "https://blog.naver.com/urreal/224003599736",
  "비에이 겨울 원데이투어": "https://blog.naver.com/urreal/224003599736",
  "오타루 눈빛거리": "https://blog.naver.com/jwhj11/224311051356",
  "삿포로 맥주박물관": "https://blog.naver.com/tokyo_flim/224374637098",
  "노보리베츠 지옥계곡": "https://blog.naver.com/chreic/224387654566",
  "오타루 당일치기": "https://blog.naver.com/jellaby__me/224364624900",
};
const naverReview = (query: string) => {
  const match = Object.keys(blogReviews).find((key) =>
    query.toLowerCase().includes(key.toLowerCase()),
  );
  return match ? blogReviews[match] : blogReviews["삿포로 눈축제"];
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
    kicker: "눈·운하·촛불",
    summary: "고즈넉한 거리와 겨울 야경을 천천히",
    image:
      "https://images.microcms-assets.io/assets/9ddb6a4f099f4480954974ab36bc8ef1/9b1adce328ee4e70a8667508fe5035b1/hokkaidohuyu7.jpg",
    stats: ["대표 설경 4.0", "야경 5.0", "휴양 4.0", "피로 보통"],
    recommendation: "이번 여행 컨셉에 조금 더 어울리는 선택",
  },
} as const;

const sharedDays = {
  day1: {
    date: "2.10 WED",
    title: "신치토세공항 → 삿포로",
    subtitle: "첫날의 중심은 눈축제 야경",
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
        "눈축제 라이트업",
        "TV타워 전망은 선택 · 오도리공원 야경을 메인으로",
      ],
      ["저녁", "삿포로에서 저녁", "체력이 남으면 스스키노 얼음축제까지"],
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
              walk: "도보 약 10분",
              href: googleMap("Former Hokkaido Government Office"),
            },
            {
              name: "삿포로 시계탑",
              walk: "도보 약 8분",
              href: googleMap("Sapporo Clock Tower"),
            },
            {
              name: "오도리공원",
              walk: "도착",
              href: googleMap("Odori Park Sapporo"),
            },
          ],
        },
      },
      "눈축제 라이트업": {
        description:
          "대형 설상이 늘어선 오도리 행사장을 중심으로 감상합니다. 해가 진 뒤 조명이 켜지면 설상의 입체감이 가장 선명해집니다.",
        map: googleMap("Sapporo Snow Festival Odori Site"),
        review: blogReviews["삿포로 눈축제"],
      },
      "삿포로에서 저녁": {
        description:
          "저녁 식사 뒤 체력이 남으면 스스키노 아이스월드로 이동하세요. 네온사인 사이에 얼음 조각이 전시되는 도심형 야간 행사입니다.",
        map: googleMap("Susukino Ice World Sapporo"),
        review: blogReviews["삿포로 눈축제"],
      },
    },
    note: "도착 시간과 적설 상황에 맞춰 산책 구간은 과감히 줄이고, 눈축제 야경에 에너지를 남겨두세요.",
  },
  day3: {
    date: "2.12 FRI",
    title: "삿포로 → 노보리베츠",
    subtitle: "맥주 한 잔 뒤, 료칸에서 멈추는 날",
    intensity: "여유",
    icon: Bath,
    blocks: [
      ["아침", "느긋한 조식 · 체크아웃", "큰 짐은 호텔 보관 후 이동"],
      ["11:00 전후", "삿포로 맥주박물관", "관람 및 시음 · 징기스칸 점심 선택"],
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
          "붉은 벽돌 건물에서 삿포로 맥주의 역사와 양조 문화를 둘러봅니다. 시음 예정이라면 이후 이동은 JR과 버스를 이용하세요.",
        map: googleMap("Sapporo Beer Museum"),
        review: blogReviews["삿포로 맥주박물관"],
      },
    },
    note: "시음이 포함되는 날이므로 차량 이동보다 JR·버스 조합이 자연스럽습니다.",
  },
  day4: {
    date: "2.13 SAT",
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
    date: "2.11 THU",
    title: "비에이·후라노 설경 원데이 투어",
    subtitle: "10–12시간 · 버스 이동만 약 5–6시간",
    intensity: "높음",
    icon: BusFront,
    booking:
      "https://www.klook.com/ko/activity/83668-hokkaido-biei-tour-from-sapporo/",
    bookingLabel: "한국어 가이드 Klook 투어 · 4.9/5 · 약 12시간",
    bookingRequired: true,
    review: blogReviews["비에이 겨울투어"],
    blocks: [
      ["07:30–08:00", "삿포로 출발", "비에이까지 약 2.5–3시간"],
      [
        "오전",
        "패치워크로드 · 크리스마스트리",
        "차창과 지정 포인트에서 광활한 설원 감상",
      ],
      ["점심", "비에이 또는 후라노", "투어별 포함 여부 확인"],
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
      ["19:00–20:30", "삿포로 귀환", "복귀 약 2–2.5시간"],
    ],
    note: "사진과 풍경 감상에는 가장 강하지만, 하루 대부분을 사용하고 이동 피로가 큽니다. 다음 날 아침을 여유롭게 잡은 이유입니다.",
  },
  otaru: {
    date: "2.11 THU",
    title: "삿포로 → 오타루 → 삿포로",
    subtitle: "눈 덮인 거리와 운하, 촛불 야경",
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
      ["17:00 이후", "오타루 눈빛거리", "2027년 공식 행사 기간 2.6–2.13"],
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
      "오타루 눈빛거리": {
        description:
          "운하와 골목에 촛불·스노 캔들이 켜지는 겨울 행사입니다. 2027년 여행일은 공식 개최 기간에 포함됩니다.",
        map: googleMap("Otaru Snow Light Path Otaru Canal"),
        review: blogReviews["오타루 눈빛거리"],
      },
    },
    note: "방문일이 2027 오타루 눈빛거리 공식 개최 기간에 포함됩니다. 눈과 촛불이 만드는 분위기를 위해 일정을 촘촘히 잡지 않는 것이 핵심입니다.",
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
    price: "2027.2.12–13 · 성인 3명 · 실시간 가격·객실 확인 (고가)",
    agoda: agodaSearch(
      "Takinoya Noboribetsu",
      "10799",
      "2027-02-12",
      "2027-02-13",
    ),
  },
  noguchi: {
    name: "보로 노구치 노보리베츠",
    jp: "望楼NOGUCHI登別",
    tag: "모던 럭셔리",
    intro:
      "성인 중심의 조용한 스위트형 숙소. 넓은 객실과 프라이버시, 현대적인 디자인을 선호할 때 강함.",
    best: "전통미보다 넓은 객실과 현대적 럭셔리를 원할 때",
    price: "2027.2.12–13 · 성인 3명 · 실시간 가격·객실 확인 (고가)",
    agoda: agodaSearch(
      "Bourou Noguchi Noboribetsu",
      "10799",
      "2027-02-12",
      "2027-02-13",
    ),
  },
  hanayura: {
    name: "료테이 하나유라",
    jp: "旅亭花ゆら",
    tag: "균형형",
    intro:
      "전통 료칸 감성과 가격의 균형이 좋고 일부 객실에 전용 노천탕이 있는 차분한 선택.",
    best: "타키노야보다 예산을 낮추되 전통 료칸 감성을 지키고 싶을 때",
    price: "2027.2.12–13 · 성인 3명 · 실시간 가격·객실 확인 (중상)",
    agoda: agodaSearch("Ryotei Hanayura", "10799", "2027-02-12", "2027-02-13"),
  },
  takimotokan: {
    name: "다이이치 타키모토칸",
    jp: "第一滝本館",
    tag: "온천 집중형",
    intro:
      "지옥계곡 바로 앞 대형 온천 호텔. 다양한 온천수와 거대한 대욕장이 강점이며, 고즈넉함은 상대적으로 약함.",
    best: "숙소의 정적보다 온천 종류와 지옥계곡 접근성이 중요할 때",
    price: "2027.2.12–13 · 성인 3명 · 실시간 가격·객실 확인 (중)",
    agoda: agodaSearch(
      "Dai-ichi Takimotokan",
      "10799",
      "2027-02-12",
      "2027-02-13",
    ),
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
  const n = day.date.startsWith("2.10")
    ? 1
    : day.date.startsWith("2.11")
      ? 2
      : day.date.startsWith("2.12")
        ? 3
        : 4;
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
              <small>예약 가능 날짜·코스·취소 조건 확인</small>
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
  const [plan, setPlan] = useState<PlanKey>("otaru");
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
          <span>2.10—2.13</span>
          <span>3박 4일</span>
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
            <Badge>DAY 1·2 포함</Badge>
          </a>
          <a
            href="https://www.sapporo.travel/ko/event/event-list/otaru-snow-light-path/"
            target="_blank"
            rel="noreferrer"
          >
            <strong>오타루 눈빛거리</strong>
            <span>2027.2.6–2.13</span>
            <Badge>DAY 2 포함</Badge>
          </a>
          <p>
            2월 10일 도착 후 눈축제는 단 이틀만 남습니다. 오타루 행사는
            귀국일까지 계속됩니다.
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
            눈축제 야경과 노보리베츠 온천은 그대로. 둘째 날의 풍경과 여행 리듬을
            골라보세요.
          </p>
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
                  <strong>{p.label}</strong>
                  <p>{p.summary}</p>
                  <div className="mini-stats">
                    {p.stats.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </div>
                {plan === key && (
                  <span className="selected-mark">
                    <Check size={15} /> 선택됨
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
          <strong>{plans[plan].label}</strong>
          <p>{plans[plan].recommendation}</p>
        </div>
      </section>
      <section className="wrap section" id="itinerary">
        <div className="section-head">
          <div>
            <p className="eyebrow">ITINERARY</p>
            <h2>3박 4일 타임라인</h2>
          </div>
          <p>날짜를 펼치면 시간, 이동, 활동과 강도를 확인할 수 있습니다.</p>
        </div>
        <Accordion
          type="multiple"
          defaultValue={["2.11 THU", "2.12 FRI"]}
          className="timeline"
        >
          <DayCard day={sharedDays.day1} />
          <DayCard day={day2[plan]} />
          <DayCard
            day={sharedDays.day3}
            selectedRyokan={selected.name}
            onOpenRyokan={goRyokan}
          />
          <DayCard day={sharedDays.day4} />
        </Accordion>
      </section>
      <section className="section section-dark" id="ryokan">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <p className="eyebrow">NOBORIBETSU · NIGHT 3</p>
              <h2>하룻밤의 결을 고르세요</h2>
            </div>
            <p>카드를 선택하면 DAY 3 일정에 바로 반영됩니다.</p>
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
                    <span>{r.price}</span>
                  </div>
                  <div className="card-links">
                    <a
                      href={r.agoda}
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
                      최신 한국 후기 <ExternalLink size={14} />
                    </a>
                  </div>
                </Card>
              );
            })}
          </div>
          <div className="price-notice">
            <strong>요금 안내</strong> 조회 조건은 2027.2.12–13, 객실 1개, 성인
            3명입니다. 아고다는 로그인·객실 타입·식사·세금 포함 여부에 따라
            요금이 달라지며 현재 장기 예약 재고가 미노출될 수 있어, 숫자를
            고정하지 않고 동일 조건의 실시간 검색 링크를 제공합니다.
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
              <h2>둘째 날이 여행의 인상을 바꿉니다</h2>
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
                비에이로 선택
              </Button>
            </article>
            <div className="recommend-seal">
              <Sparkles size={17} />
              현재 컨셉 추천
            </div>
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
                오타루로 선택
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
            <li>2월 압설·블랙아이스 위험</li>
            <li>눈축제 기간 시내 주차와 교통 불편</li>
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
          <p className="eyebrow">SAPPORO · NIGHT 1–2</p>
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
                    href={agodaSearch(h[0], "3434", "2027-02-10", "2027-02-12")}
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
            조회 조건: 2027.2.10–12 · 2박 · 성인 3명 · 객실 1개. 트리플 가능
            객실 재고를 확인하세요.
          </p>
        </article>
      </section>
      <section className="wrap references">
        <p className="eyebrow">PLACES & REVIEWS</p>
        <h2>장소별 참고 링크</h2>
        <div className="reference-grid">
          {[
            [
              "삿포로 눈축제",
              "오도리·스스키노 야경",
              "https://www.snowfes.com/",
              "2026 삿포로 눈축제 후기",
            ],
            [
              "비에이 겨울투어",
              "설원·청의호수·흰수염폭포",
              "https://www.klook.com/ko/activity/83668-hokkaido-biei-tour-from-sapporo/",
              "2026 비에이 겨울 원데이투어 후기",
            ],
            [
              "오타루 눈빛거리",
              "2027.2.6–13 공식 일정",
              "https://www.sapporo.travel/ko/event/event-list/otaru-snow-light-path/",
              "2026 오타루 눈빛거리 후기",
            ],
            [
              "삿포로 맥주박물관",
              "관람·시음·징기스칸",
              "https://www.sapporobeer.jp/english/brewery/s_museum/",
              "2026 삿포로 맥주박물관 후기",
            ],
            [
              "노보리베츠 지옥계곡",
              "DAY 4 짧은 설경 산책",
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
                <a href={naverReview(x[3])} target="_blank" rel="noreferrer">
                  한국 후기 <ExternalLink size={13} />
                </a>
              </span>
            </article>
          ))}
        </div>
      </section>
      <footer>
        <div className="wrap">
          <div>
            <Snowflake size={18} />
            <strong>HOKKAIDO · FEB 2027</strong>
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
