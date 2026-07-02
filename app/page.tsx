import Image from "next/image";
import { BookingForm } from "./components/BookingForm";
import { EnvironmentCarousel } from "./components/EnvironmentCarousel";

const services = [
  {
    badge: "推荐",
    time: "约 70 分钟",
    title: "蓬松净洗",
    copy: "适合日常清洁、轻微打结、换季掉毛。含温和沐浴、护毛素、吹干梳开、脚底毛修整。",
    price: "128 起",
    featured: true,
  },
  {
    badge: "猫咪友好",
    time: "约 90 分钟",
    title: "静音猫洗",
    copy: "减少等候和噪音刺激，分步清洁、毛巾吸水、低风速吹干，适合敏感猫和首次洗护。",
    price: "168 起",
  },
  {
    badge: "深层护理",
    time: "约 110 分钟",
    title: "皮毛舒缓",
    copy: "针对皮屑、油脂、异味和毛结，增加局部护理、开结梳理和洗后皮毛观察记录。",
    price: "198 起",
  },
];

const careSteps = [
  ["01", "入店评估", "查看皮肤、耳道、指甲、毛结和情绪状态，先确认能否安全洗护。"],
  ["02", "温和清洁", "按毛质选择清洁产品，眼鼻耳避水处理，敏感宠物缩短单次站台时间。"],
  ["03", "吹干梳理", "低噪风箱和手吹配合，重点处理腋下、腹部、尾根等容易潮湿的位置。"],
  ["04", "洗后反馈", "拍照记录，说明掉毛、结块、皮肤异常和下次建议间隔。"],
];

const assuranceItems = [
  ["用品可追溯", "浴巾、梳具、剪刀和台面按场次消毒，清洁记录每日更新。"],
  ["拒绝强行完成", "明显应激、皮肤破损、疑似疾病会暂停服务并建议就医。"],
  ["透明计价", "大面积开结、特殊护理会先说明时长和费用，再由主人确认。"],
];

const shellClass = "mx-auto w-[min(1120px,calc(100%_-_40px))] max-sm:w-[calc(100%_-_28px)]";
const eyebrowClass = "mb-3.5 text-[13px] font-black uppercase tracking-normal text-[#167b83]";
const sectionTitleClass = "mb-0 text-[clamp(34px,5vw,58px)] leading-[1.08] tracking-normal";
const softButtonClass =
  "inline-flex min-h-[52px] items-center justify-center rounded-full px-6 font-black transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#f47f64]/45";

export default function Home() {
  return (
    <>
      <header
        className="fixed left-1/2 top-4 z-20 grid min-h-[58px] w-[min(1120px,calc(100%_-_32px))] -translate-x-1/2 grid-cols-[1fr_auto_1fr] items-center rounded-lg border border-white/50 bg-[#f7fbf8]/80 px-2.5 py-2 pl-4 shadow-[0_10px_32px_rgba(23,43,44,0.12)] backdrop-blur-[18px] max-md:grid-cols-[1fr_auto] max-md:gap-2 max-sm:top-2.5 max-sm:w-[calc(100%_-_20px)] max-sm:pl-3"
        aria-label="主导航"
      >
        <a className="inline-flex items-center gap-2.5 font-extrabold" href="#top" aria-label="澄澈宠物护理首页">
          <span className="relative h-[25px] w-[25px] rounded-[50%_50%_46%_48%] border-[3px] border-[#167b83] bg-[#dcefee] after:absolute after:-right-1.5 after:bottom-0 after:h-2.5 after:w-2.5 after:rounded-full after:bg-[#f47f64] after:content-['']" aria-hidden="true" />
          <span className="max-sm:max-w-[7em]">澄澈宠物护理</span>
        </a>
        <nav className="inline-flex justify-center gap-1.5 rounded-full bg-white/55 p-1 max-md:hidden" aria-label="页面导航">
          {[
            ["套餐", "#services"],
            ["环境", "#environment"],
            ["流程", "#care"],
            ["预约", "#booking"],
            ["地址", "#location"],
          ].map(([label, href]) => (
            <a key={href} className="min-w-[58px] rounded-full px-3 py-2 text-center text-sm font-bold text-[#5d7172] hover:bg-white hover:text-[#167b83] focus-visible:bg-white focus-visible:text-[#167b83] focus-visible:outline-none" href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="inline-flex min-h-10 items-center justify-self-end rounded-full bg-[#172b2c] px-4 text-sm font-extrabold text-white max-sm:min-h-[38px] max-sm:px-3 max-sm:text-xs" href="tel:400-816-0826">
          400-816-0826
        </a>
      </header>

      <main id="top">
        <section className="relative isolate grid min-h-[92svh] items-center overflow-hidden px-[clamp(20px,6vw,82px)] pb-[68px] pt-[126px] max-md:min-h-[88svh] max-md:pt-28 max-sm:min-h-0 max-sm:px-[18px] max-sm:pb-11 max-sm:pt-[104px]" aria-labelledby="hero-title">
          <Image
            className="absolute inset-0 -z-30 object-cover object-[60%_center] max-md:object-[68%_center]"
            src="/assets/pet-grooming-hero.png"
            alt="明亮洗护室里，一只刚洗完的小型犬裹着柔软毛巾"
            fill
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(247,251,248,0.96)_0%,rgba(247,251,248,0.86)_32%,rgba(247,251,248,0.18)_64%),linear-gradient(180deg,rgba(23,43,44,0.22),transparent_30%,rgba(23,43,44,0.14))] max-md:bg-[linear-gradient(90deg,rgba(247,251,248,0.97)_0%,rgba(247,251,248,0.78)_56%,rgba(247,251,248,0.18)),linear-gradient(180deg,rgba(23,43,44,0.18),transparent_40%,rgba(23,43,44,0.18))]" aria-hidden="true" />
          <div className="absolute -right-[8vw] bottom-0 -z-10 h-[110px] w-[72vw] rounded-t-[58%] bg-[#49b8bd]/70 [clip-path:polygon(0_58%,8%_50%,18%_57%,28%_44%,39%_52%,52%_38%,64%_49%,74%_42%,86%_52%,100%_43%,100%_100%,0_100%)] max-sm:h-[74px]" aria-hidden="true" />
          <div className="w-[min(610px,100%)]">
            <p className={eyebrowClass}>猫犬友好 · 分龄洗护 · 可预约到店</p>
            <h1 id="hero-title" className="mb-[22px] text-[clamp(52px,8vw,104px)] leading-[0.94] tracking-normal">
              <span className="block">宠物洗护</span>
              <span className="block">预约</span>
            </h1>
            <p className="mb-[30px] max-w-[560px] text-[clamp(17px,2vw,22px)] leading-[1.75] text-[#30494b]">
              从皮毛评估、温和清洁到吹干梳理，一次洗护只做一件事：让毛孩子干净、放松、带着好闻的蓬松感回家。
            </p>
            <div className="flex flex-wrap gap-3 max-sm:[&>a]:w-full" aria-label="主要操作">
              <a className={`${softButtonClass} bg-[#f47f64] text-white shadow-[0_12px_28px_rgba(244,127,100,0.34)]`} href="#booking">
                立即预约
              </a>
              <a className={`${softButtonClass} border border-[#172b2c]/20 bg-white/70 text-[#172b2c]`} href="#services">
                查看套餐
              </a>
            </div>
          </div>
          <div className="absolute bottom-[46px] right-[clamp(18px,5vw,76px)] grid min-h-44 w-[min(176px,calc(100%_-_36px))] place-items-center rounded-lg border border-white/70 bg-white/75 p-5 text-center shadow-[0_22px_60px_rgba(23,43,44,0.16)] backdrop-blur-xl max-md:static max-md:mt-[34px] max-md:min-h-[108px] max-md:w-[min(100%,280px)] max-md:grid-cols-[1fr_auto_1fr] max-md:gap-2.5" aria-label="今日可预约信息">
            <span className="text-[13px] font-extrabold text-[#5d7172]">今日余位</span>
            <strong className="text-[68px] leading-[0.9] text-[#167b83] max-md:text-5xl">6</strong>
            <span className="text-[13px] font-extrabold text-[#5d7172]">18:30 前可送洗</span>
          </div>
        </section>

        <section className={`${shellClass} relative z-[2] -mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-[#172b2c]/15 bg-[#172b2c]/15 shadow-[0_22px_60px_rgba(23,43,44,0.16)] max-md:mt-0 max-md:grid-cols-1`} aria-label="服务亮点">
          {[
            ["一宠一浴巾", "清洗、烘干、消毒分区管理"],
            ["低噪吹干", "怕风、怕声宠物可分段安抚"],
            ["皮毛记录", "结块、皮屑、耳道状态当日反馈"],
          ].map(([title, copy]) => (
            <div key={title} className="grid min-h-28 gap-2 bg-white p-6 max-sm:p-[18px]">
              <strong className="text-lg">{title}</strong>
              <span className="leading-[1.55] text-[#5d7172]">{copy}</span>
            </div>
          ))}
        </section>

        <section className={`${shellClass} pt-[98px] max-md:pt-[74px]`} id="services" aria-labelledby="services-title">
          <SectionHeading eyebrow="Wash menu" title="按状态选套餐，不按焦虑加价" id="services-title">
            价格按体型和毛量细分，到店评估后确认。所有套餐都包含基础健康观察和洗后护理建议。
          </SectionHeading>
          <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
            {services.map((service) => (
              <article key={service.title} className="grid min-h-[360px] content-start rounded-lg border border-[#172b2c]/15 bg-[linear-gradient(180deg,rgba(73,184,189,0.16),rgba(255,255,255,0.98))] p-6 shadow-[0_22px_60px_rgba(23,43,44,0.12)] max-sm:min-h-[300px] max-sm:p-[18px]">
                <div className="mb-[54px] flex justify-between gap-3 text-[13px] font-black text-[#167b83] max-md:mb-6">
                  <span>{service.badge}</span>
                  <span>{service.time}</span>
                </div>
                <h3 className="mb-3 text-[28px]">{service.title}</h3>
                <p className="leading-[1.75] text-[#5d7172]">{service.copy}</p>
                <div className="mt-auto pt-[26px] text-[34px] font-black text-[#172b2c]">
                  <span className="mr-1 text-lg text-[#f47f64]">¥</span>
                  {service.price}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${shellClass} pt-24`} id="environment" aria-labelledby="environment-title">
          <SectionHeading eyebrow="Store environment" title="像高端护理空间一样安静、明亮、可视" id="environment-title">
            接待、洗护、吹干护理分区独立，减少交叉干扰，也让主人更清楚每一步发生在哪里。
          </SectionHeading>
          <EnvironmentCarousel />
        </section>

        <section className={`${shellClass} relative isolate mt-[104px] overflow-hidden rounded-lg bg-[#172b2c] p-[58px] text-white max-md:mt-[74px] max-md:p-[34px_22px]`} id="care" aria-labelledby="care-title">
          <div className="absolute -left-[8vw] top-0 -z-10 h-[86px] w-[76vw] rotate-180 rounded-t-[58%] bg-[#49b8bd]/35 [clip-path:polygon(0_58%,8%_50%,18%_57%,28%_44%,39%_52%,52%_38%,64%_49%,74%_42%,86%_52%,100%_43%,100%_100%,0_100%)]" aria-hidden="true" />
          <div className="max-w-[760px]">
            <p className="mb-3.5 text-[13px] font-black uppercase text-[#a8e5df]">Care route</p>
            <h2 id="care-title" className={sectionTitleClass}>从进店到回家，每一步都能看见</h2>
          </div>
          <ol className="mt-[42px] grid list-none grid-cols-4 gap-3.5 p-0 max-md:grid-cols-1">
            {careSteps.map(([number, title, copy]) => (
              <li key={number} className="min-h-[230px] rounded-lg border border-white/15 bg-white/5 p-5 max-md:min-h-0">
                <span className="mb-11 block font-black text-[#a8e5df] max-md:mb-6">{number}</span>
                <h3 className="mb-2.5 text-[22px]">{title}</h3>
                <p className="leading-[1.72] text-white/70">{copy}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={`${shellClass} pt-[98px] max-md:pt-[74px]`} aria-labelledby="assurance-title">
          <SectionHeading eyebrow="Why us" title="把“干净”做成可复查的护理" id="assurance-title">
            从清洁用品、服务边界到费用确认，洗护过程保持可解释、可复查。
          </SectionHeading>
          <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
            {assuranceItems.map(([title, copy]) => (
              <article key={title} className="min-h-[210px] rounded-lg border border-[#172b2c]/15 bg-white p-6 shadow-[0_14px_34px_rgba(23,43,44,0.08)] max-sm:p-[18px]">
                <span className="mb-10 block h-1 w-14 rounded-full bg-[#9fbd83] max-md:mb-6" aria-hidden="true" />
                <h3 className="mb-2.5 text-[22px]">{title}</h3>
                <p className="mb-0 leading-[1.72] text-[#5d7172]">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${shellClass} grid grid-cols-[0.82fr_1.18fr] items-start gap-[34px] py-[98px] max-md:grid-cols-1 max-md:py-[74px]`} id="booking" aria-labelledby="booking-title">
          <div>
            <p className={eyebrowClass}>Book a bath</p>
            <h2 id="booking-title" className={sectionTitleClass}>预约一次不赶时间的洗护</h2>
            <p className="mt-5 text-[17px] leading-[1.85] text-[#5d7172]">
              留下宠物信息，我们会在 15 分钟内确认可预约时段。首次到店建议多预留 20 分钟做皮毛评估。
            </p>
            <div className="mt-9 grid gap-2 rounded-lg border border-[#172b2c]/15 bg-[linear-gradient(135deg,rgba(159,189,131,0.22),rgba(73,184,189,0.12))] p-[22px]">
              <strong>营业时间</strong>
              <span className="text-[#5d7172]">周一至周日 10:00 - 21:00</span>
            </div>
          </div>
          <BookingForm />
        </section>

        <section className={`${shellClass} grid grid-cols-[0.92fr_1.08fr] items-stretch gap-[34px] pb-[104px] max-md:grid-cols-1`} id="location" aria-labelledby="location-title">
          <div>
            <p className={eyebrowClass}>Store address</p>
            <h2 id="location-title" className={sectionTitleClass}>到店前，先认准这只小爪印</h2>
            <p className="mt-5 text-[17px] leading-[1.85] text-[#5d7172]">
              门店在美的·翰林府-东区 6 幢附近，靠近武南中路与新平路交汇处。到楼下后沿着东区内侧小路走，看到清澈玻璃门和浅绿色招牌就是我们。
            </p>
            <address className="mt-7 block rounded-lg border border-[#49b8bd]/30 bg-white/80 px-[22px] py-5 not-italic font-black leading-[1.75] text-[#172b2c] shadow-[0_14px_34px_rgba(23,43,44,0.08)]">
              江苏省常州市武进区武南中路
              <br />
              美的·翰林府-东区 6 幢附近
            </address>
          </div>
          <LocationMap />
        </section>
      </main>

      <footer className="flex flex-wrap justify-center gap-x-6 gap-y-3.5 border-t border-[#172b2c]/15 px-5 pb-9 pt-6 text-sm text-[#5d7172]">
        <span>澄澈宠物护理</span>
        <span>江苏省常州市武进区武南中路，美的·翰林府-东区 6 幢附近</span>
        <span>© 2026 ClearPaw Care</span>
      </footer>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  id,
  children,
}: Readonly<{
  eyebrow: string;
  title: string;
  id: string;
  children: React.ReactNode;
}>) {
  return (
    <div className="mb-[30px] max-w-[860px]">
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 id={id} className={sectionTitleClass}>{title}</h2>
      <p className="mt-5 max-w-[760px] text-[17px] leading-[1.85] text-[#5d7172]">{children}</p>
    </div>
  );
}

function LocationMap() {
  return (
    <div className="relative h-full w-full max-w-[620px] justify-self-end overflow-hidden rounded-lg max-md:h-auto border border-[#172b2c]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.98),rgba(220,239,238,0.72))] p-3 shadow-[0_22px_60px_rgba(23,43,44,0.16)] max-md:max-w-none" role="img" aria-label="清新宠物店风格地图，标记门店在美的翰林府东区六幢附近">
      <svg className="block h-full min-h-[340px] w-full rounded-md max-md:aspect-[760/440] max-md:h-auto max-md:min-h-0" viewBox="0 0 760 440" focusable="false" aria-hidden="true">
        <defs>
          <pattern id="mapDots" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.5" fill="#c7e9e5" opacity="0.65" />
          </pattern>
        </defs>
        <rect width="760" height="440" rx="24" fill="#f3fbf7" />
        <rect width="760" height="440" fill="url(#mapDots)" />
        <path d="M-20 350 C105 326 208 374 338 350 S575 332 790 352 L790 456 L-20 456 Z" fill="#82d8e6" />
        <path d="M510 26 h220 a20 20 0 0 1 20 20 v98 a20 20 0 0 1 -20 20 h-186 c-32 0 -58 -26 -58 -58 v-56 a24 24 0 0 1 24 -24 Z" fill="#c8edc4" />
        <path d="M315 164 C402 132 500 148 566 198 C606 229 625 276 609 320 C583 391 477 395 391 366 C306 338 262 279 276 224 C283 196 296 175 315 164 Z" fill="rgba(188,214,232,0.62)" stroke="rgba(73,184,189,0.52)" strokeWidth="3" />
        <path d="M288 -20 C300 74 277 156 286 238 C296 318 306 374 286 460" fill="none" stroke="#ffe3aa" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-10 332 C128 330 210 350 316 336 C448 319 558 326 770 326" fill="none" stroke="#ffe3aa" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" />
        {[
          "M342 178 C424 170 492 178 573 164",
          "M344 238 C434 248 506 234 604 244",
          "M366 298 C434 288 522 296 612 282",
          "M112 96 C168 84 212 116 270 98",
          "M76 250 C155 254 214 230 276 236",
        ].map((d) => (
          <path key={d} d={d} fill="none" stroke="#ffffff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" filter="drop-shadow(0 1px 0 rgba(23,43,44,0.16))" />
        ))}
        <MapBuilding x={346} y={186} label="13~1幢" width={78} />
        <MapBuilding x={374} y={270} label="6幢" width={70} store />
        <MapBuilding x={486} y={250} label="5幢" width={64} />
        <MapBuilding x={556} y={216} label="8幢" width={66} />
        <MapBuilding x={572} y={112} label="15幢" width={78} />
        <MapLabel x={270} y={92} color="#b07927" rotate>新平路</MapLabel>
        <MapLabel x={432} y={350} color="#b07927">武南中路</MapLabel>
        <MapLabel x={374} y={396} color="#167b83">武南河</MapLabel>
        <MapLabel x={488} y={206} color="#167b83">美的·翰林府-东区</MapLabel>
        <MapLabel x={548} y={80} color="#167b83" size={16}>武进区学府小学</MapLabel>
        <path d="M518 306 C486 292 448 286 411 287" fill="none" stroke="#f47f64" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
        <g transform="translate(410 138)">
          <path d="M0 0 C-33 0 -60 27 -60 60 C-60 101 -15 132 0 151 C15 132 60 101 60 60 C60 27 33 0 0 0 Z" fill="#f47f64" stroke="#ffffff" strokeWidth="7" filter="drop-shadow(0 16px 18px rgba(244,127,100,0.28))" />
          <circle cx="-18" cy="50" r="10" fill="#ffffff" />
          <circle cx="0" cy="40" r="11" fill="#ffffff" />
          <circle cx="18" cy="50" r="10" fill="#ffffff" />
          <ellipse cx="0" cy="68" rx="24" ry="18" fill="#ffffff" />
          <text x="0" y="-14" fill="#172b2c" fontSize="18" fontWeight="900" textAnchor="middle" stroke="#ffffff" strokeWidth="6" paintOrder="stroke">
            澄澈宠物护理
          </text>
        </g>
      </svg>
      <div className="absolute bottom-7 right-7 grid max-w-[min(310px,calc(100%_-_56px))] gap-1 rounded-lg border border-white/70 bg-white/90 px-[18px] py-[15px] shadow-[0_14px_32px_rgba(23,43,44,0.12)] backdrop-blur max-sm:static max-sm:mt-3 max-sm:max-w-none">
        <strong className="text-lg text-[#167b83]">门店位置</strong>
        <span className="text-sm leading-[1.45] text-[#5d7172]">美的·翰林府-东区 6 幢附近</span>
      </div>
    </div>
  );
}

function MapBuilding({
  x,
  y,
  label,
  width,
  store = false,
}: Readonly<{
  x: number;
  y: number;
  label: string;
  width: number;
  store?: boolean;
}>) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width={width} height="38" rx="7" fill={store ? "#d8f4e8" : "#e4f1f4"} stroke={store ? "#167b83" : "rgba(73,184,189,0.18)"} strokeWidth="2" />
      <text x={width / 2} y="25" fill="#7c98a0" fontSize="15" fontWeight="900" textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function MapLabel({
  x,
  y,
  color,
  size = 18,
  rotate = false,
  children,
}: Readonly<{
  x: number;
  y: number;
  color: string;
  size?: number;
  rotate?: boolean;
  children: React.ReactNode;
}>) {
  return (
    <text
      x={x}
      y={y}
      fill={color}
      fontSize={size}
      fontWeight="900"
      textAnchor="middle"
      stroke="rgba(255,255,255,0.86)"
      strokeWidth="5"
      paintOrder="stroke"
      transform={rotate ? `rotate(88 ${x} ${y})` : undefined}
    >
      {children}
    </text>
  );
}



