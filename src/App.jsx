import React from "react";

const muscleTypes = [
  {
    title: "잉글리시 마스터",
    desc: "읽기 속도와 문장 처리 모두 안정적으로 자동화된 상태입니다.",
    tag: "완성형",
  },
  {
    title: "탄탄한 갓반인",
    desc: "전반적으로 잘하지만 특정 구간에서만 속도가 떨어집니다.",
    tag: "균형형",
  },
  {
    title: "마른 비만형",
    desc: "아는 건 많지만 실제 읽기 속도가 느린 상태입니다.",
    tag: "비효율형",
  },
  {
    title: "유산소 특화형",
    desc: "읽는 건 빠르지만 정확한 문장 처리가 부족합니다.",
    tag: "속도형",
  },
  {
    title: "기초 빌드업형",
    desc: "기초 단어와 문법부터 다시 쌓아야 하는 단계입니다.",
    tag: "기초형",
  },
];

const steps = [
  {
    num: "01",
    title: "문법은 한정된 규칙입니다",
    desc: "반복하면 자동화됩니다.",
    icon: "↯",
  },
  {
    num: "02",
    title: "단어는 계속 확장됩니다",
    desc: "새로운 단어를 계속 배우게 됩니다.",
    icon: "◎",
  },
  {
    num: "03",
    title: "문법을 반복 훈련합니다",
    desc: "새 단어 속에서 기존 문법을 계속 적용합니다.",
    icon: "⟳",
  },
  {
    num: "04",
    title: "문장이 독해가 됩니다",
    desc: "단어는 문장이 되고 문장은 이해가 됩니다.",
    icon: "▲",
  },
];

const progressValues = [68, 76, 72, 88, 91];

function Button({ children, variant = "primary", className = "", href = "#" }) {
  const base = "inline-flex items-center justify-center rounded-full px-6 py-3 font-bold transition active:scale-[0.98]";
  const styles =
    variant === "secondary"
      ? "border border-[#BFD4CE] bg-white text-[#0F172A] hover:bg-[#ECFDF5]"
      : variant === "accent"
        ? "bg-[#FB7A18] text-white hover:bg-[#E65F00]"
        : "bg-[#059669] text-white hover:bg-[#047857]";

  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-[2rem] border border-[#E2E8F0] bg-white shadow-sm ${className}`}>{children}</div>;
}

function CheckBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-[#475569] shadow-sm">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#059669] text-xs font-black text-white">✓</span>
      {children}
    </span>
  );
}

function runSmokeTests() {
  console.assert(muscleTypes.length === 6, "Expected 6 diagnosis types");
  console.assert(steps.length === 4, "Expected 4 method steps");
  console.assert(progressValues.every((value) => value >= 0 && value <= 100), "Progress values must be percentages");
  console.assert(typeof Button === "function", "Button component should be defined");
  console.assert(typeof Card === "function", "Card component should be defined");
}

runSmokeTests();

export default function EnglishMuscleLanding() {
  return (
    <div className="min-h-screen break-keep bg-[#F8FAFC] text-[#0F172A]">
      <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-[#F8FAFC]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <div className="flex items-center gap-2 font-bold tracking-tight">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#059669] text-white">EM</div>
            <span>ENGLISH MUSCLE</span>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-[#475569] md:flex">
            <a href="#problem" className="hover:text-[#0F172A]">문제</a>
            <a href="#method" className="hover:text-[#0F172A]">훈련 방식</a>
            <a href="#diagnosis" className="hover:text-[#0F172A]">진단</a>
          </nav>
          <Button href="#cta" className="px-5 py-2.5 text-sm">1분 체험하기</Button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-5 py-20 md:px-8 md:py-28">
          <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-[#A7F3D0] blur-3xl" />
          <div className="absolute bottom-[-140px] right-[-100px] h-96 w-96 rounded-full bg-[#FED7AA] blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
            <div className="animate-[fadeIn_0.7s_ease-out]">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-sm text-[#059669] shadow-sm">
                <span>✦</span>
                오늘의 영어 근육 훈련
              </div>
              <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
                단어 때문에 멈추는 영어,
                <span className="block text-[#FB7A18]">읽기 속도로 끝냅니다.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#475569] md:text-xl">
                문법을 아는 것과 자동으로 나오는 것은 다릅니다.
잉글리시 머슬은 읽기 상태를 유지한 채 어휘를 확장하고,
반복 노출로 문법을 자동화합니다.
스펠링은 자연스럽게 따라옵니다.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#cta" className="h-14 px-8 text-base">
                  내 영어 속도 측정하기 <span className="ml-2">→</span>
                </Button>
                <Button href="#method" variant="secondary" className="h-14 px-8 text-base">
                  훈련 방식 보기
                </Button>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <CheckBadge>스펠링 강제 암기 없음</CheckBadge>
                <CheckBadge>독해 중심 훈련</CheckBadge>
                <CheckBadge>1분 진단</CheckBadge>
              </div>
            </div>

            <div className="relative">
              <div className="mx-auto w-[320px] aspect-[9/17] rounded-[3rem] border border-[#0F172A]/10 bg-[#020617] p-3 shadow-2xl">
                <div className="flex h-full flex-col rounded-[2.4rem] bg-white p-5">
                  <div className="mx-auto mb-5 h-5 w-24 rounded-full bg-[#020617]" />
                  <div className="flex flex-1 flex-col rounded-[2rem] bg-[#ECFDF5] p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#059669]">오늘의 테스트</span>
                      <span className="rounded-full bg-white px-3 py-1 text-xs text-[#475569]">60초</span>
                    </div>
                    <h3 className="text-2xl font-black">단어 막힘 테스트</h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">아는 단어를 얼마나 빠르게 읽는지 측정합니다.</p>
                    <Card className="mt-5 flex-1 border-0 p-5 shadow-sm">
                      <div className="text-xs font-semibold text-[#64748B]">WORD</div>
                      <div className="mt-2 text-4xl font-black tracking-tight">recognize</div>
                      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
                        <div className="h-full w-2/3 rounded-full bg-[#FB7A18]" />
                      </div>
                      <div className="mt-4 flex justify-between text-xs text-[#475569]">
                        <span>반응 시간</span>
                        <strong>0.8초</strong>
                      </div>
                    </Card>
                    <Button href="#cta" className="mt-5 h-12 w-full rounded-2xl">다음 단어 보기</Button>
                  </div>
                </div>
              </div>
              <div className="absolute -left-4 top-10 hidden rounded-3xl bg-white p-4 shadow-xl md:block">
                <div className="text-xs text-[#64748B]">어휘 인식 속도</div>
                <div className="mt-1 text-2xl font-black text-[#FB7A18]">+34%</div>
              </div>
              <div className="absolute -right-3 bottom-16 hidden rounded-3xl bg-white p-4 shadow-xl md:block">
                <div className="text-xs text-[#64748B]">문장 처리</div>
                <div className="mt-1 text-2xl font-black text-[#059669]">Level 3</div>
              </div>
            </div>
          </div>
        </section>

        <section id="problem" className="bg-white px-5 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-bold text-[#FB7A18]">PROBLEM</p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">문제는 영어 실력이 아니라, 멈추는 지점입니다.</h2>
              <p className="mt-5 text-lg leading-8 text-[#475569]">
                실제 학습 현장에서 많은 학생들은 문법과 독해 능력은 충분함에도 불구하고,
                단어에서 멈추면서 전체 독해 흐름이 끊기는 문제를 겪습니다.
                이는 단순한 어휘 부족이 아니라, 읽기 속도와 처리 방식의 문제입니다.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">

              <Card className="bg-[#F8FAFC] p-8 border-2 border-[#E2E8F0]">
                <h3 className="text-2xl font-black text-[#0F172A]">기존 단어 공부</h3>
                <div className="mt-6 space-y-4 text-[#0F172A]">
                  <div className="flex justify-between">
                    <span className="text-[#475569]">학습 방식</span>
                    <strong className="text-[#0F172A]">스펠링 암기</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#475569]">결과</span>
                    <strong className="text-[#0F172A]">읽기에서 멈춤</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#475569]">시간 효율</span>
                    <strong className="text-[#0F172A]">낮음</strong>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-[#059669] bg-[#ECFDF5] p-8">
                <h3 className="text-2xl font-black text-[#064E3B]">잉글리시 머슬</h3>
                <div className="mt-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[#475569]">학습 방식</span>
                    <strong className="text-[#059669]">읽기 속도 훈련</strong>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#475569]">결과</span>
                    <strong className="text-[#059669]">끊김 없는 독해</strong>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#475569]">시간 효율</span>
                    <strong className="text-[#059669]">높음</strong>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section id="method" className="px-5 py-20 md:px-8">
          <div className="mx-auto max-w-7xl text-center">
            <p className="mb-3 text-sm font-bold text-[#FB7A18]">METHOD</p>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">문법 반복 훈련으로 자동화됩니다</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#475569]">
              문법은 한정된 규칙입니다. 반복하면 자동화됩니다.
            </p>
            <div className="mt-12 grid gap-5 md:grid-cols-4">
              {steps.map((step) => (
                <Card key={step.num} className="p-7 text-left transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-sm font-black text-[#FB7A18]">{step.num}</span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ECFDF5] text-xl font-black text-[#059669]">{step.icon}</div>
                  </div>
                  <h3 className="text-xl font-black">{step.title}</h3>
                  <p className="mt-3 leading-7 text-[#475569]">{step.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F1F5F9] px-5 py-20 md:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-bold text-[#FB7A18]">DASHBOARD</p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">내가 늘고 있다는 느낌을 숫자로 보여줍니다.</h2>
              <p className="mt-5 text-lg leading-8 text-[#475569]">
                잉글리시머슬은 회원님의 어휘와 문법을 측정하여 현재의 학습상태를 분석하여 관리합니다.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                  <div className="text-sm text-[#64748B]">T1 어휘</div>
                  <div className="mt-2 text-4xl font-black text-[#FB7A18]">0.8초</div>
                  <div className="mt-2 text-sm text-[#475569]">단어를 읽고 의미를 고르는 시간</div>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                  <div className="text-sm text-[#64748B]">T2 문법</div>
                  <div className="mt-2 text-4xl font-black text-[#059669]">4.2초</div>
                  <div className="mt-2 text-sm text-[#475569]">문장을 이해하고 반응하는 시간</div>
                </div>
              </div>
            </div>
            <div className="rounded-[2.5rem] bg-white p-6 shadow-xl">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-black">이번 주 성장 리포트</h3>
                <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs text-[#059669]">LIVE</span>
              </div>
              <div className="space-y-5">
                {progressValues.map((value, index) => (
                  <div key={index}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-[#475569]">Day {index + 1}</span>
                      <strong>{value}%</strong>
                    </div>
                    <div className="h-3 rounded-full bg-[#E7EFEC]">
                      <div className="h-3 rounded-full bg-[#059669]" style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="diagnosis" className="bg-white px-5 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-3 text-sm font-bold text-[#FB7A18]">DIAGNOSIS</p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">6가지 학습 유형으로 현재 상태를 진단합니다.</h2>
              <p className="mt-5 text-lg leading-8 text-[#475569]">잉글리시머슬은 회원님의 학습상태를 분석하여 5개의 유형으로 분류한 후 취약한 부분을 찾아내 다시 집중 훈련합니다.</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {muscleTypes.map((item) => (
                <Card key={item.title} className="p-7 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="inline-flex rounded-full bg-[#F4E5E1] px-3 py-1 text-xs font-bold text-[#FB7A18]">{item.tag}</span>
                  <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#475569]">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="cta" className="px-5 py-20 md:px-8">
          <div className="mx-auto max-w-5xl rounded-[3rem] bg-[#0F172A] px-8 py-14 text-center text-white shadow-2xl md:px-16">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl">↗</div>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">당신의 영어는 어디서 멈출까요?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/70">
              1분만 테스트하면 단어 인식 속도와 문장 처리 속도를 확인할 수 있습니다.
            </p>
            <Button variant="accent" href="#" className="mt-8 h-14 px-8 text-base">
              지금 바로 1분 체험하기 <span className="ml-2">→</span>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E8F0] px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 text-sm text-[#475569] md:flex-row">
          <div>
            <div className="font-black text-[#0F172A]">ENGLISH MUSCLE</div>
            <p className="mt-2">읽기 속도로 만드는 영어 근육</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#0F172A]">Terms</a>
            <a href="#" className="hover:text-[#0F172A]">Privacy</a>
            <a href="#" className="hover:text-[#0F172A]">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
