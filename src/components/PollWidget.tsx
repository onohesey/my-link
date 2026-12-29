"use client";

import { useState } from "react";

const OPTIONS = [
  { id: "ui", label: "반응형 웹 인터페이스 구축" },
  { id: "speed", label: "빠른 프로토타이핑 & 성능 개선" },
  { id: "retro", label: "레트로/하드웨어 감성 UI 실험" },
];

export default function PollWidget() {
  const [selected, setSelected] = useState("ui");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="poll" className="plate-light overflow-hidden rounded-[6px]">
      <div className="plate flex items-center gap-2 px-3 py-1.5">
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 bg-[#f68d1f] border border-[#21242e]"
        />
        <h2 className="text-[11px] font-bold tracking-[0.5px] text-[#21242e] uppercase">
          DEVELOPER&apos;S POLL
        </h2>
      </div>

      <div className="p-3">
        <p className="text-[12px] font-bold leading-[1.4] text-[#21242e]">
          다음 프로젝트에서 가장 기대되는 포인트는?
        </p>

        <form
          className="mt-2.5 space-y-2"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          {OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex cursor-pointer items-center gap-2 text-[12px] text-[#21242e]"
            >
              <input
                type="radio"
                name="dev-poll"
                value={opt.id}
                checked={selected === opt.id}
                onChange={() => {
                  setSelected(opt.id);
                  setSubmitted(false);
                }}
                className="h-3.5 w-3.5 shrink-0 accent-[#f68d1f]"
              />
              <span className="leading-[1.3]">{opt.label}</span>
            </label>
          ))}

          <div className="dotted-rule my-2.5" />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="submit"
              className="chip-signal min-h-[28px] cursor-pointer rounded-[2px] px-4 py-1 text-[11px] font-bold tracking-[0.5px] uppercase"
            >
              SUBMIT
            </button>
            {submitted ? (
              <span className="text-[11px] font-bold text-[#21242e]">
                투표가 반영되었습니다!
              </span>
            ) : (
              <span className="font-pixel-ui text-[10px] text-[#3d4f97]">
                PICK ONE
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
