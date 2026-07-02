"use client";

import { FormEvent, useRef, useState } from "react";

const inputClass =
  "min-h-12 w-full rounded-lg border border-[#172b2c]/20 bg-[#fbfdfc] px-3.5 py-3 text-[#172b2c] outline-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#f47f64]/45";

export function BookingForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("已收到预约信息，我们会尽快联系你确认时段。");
    formRef.current?.reset();
  }

  return (
    <form
      ref={formRef}
      className="grid gap-4 rounded-lg border border-[#172b2c]/15 bg-white p-[22px] shadow-[0_22px_60px_rgba(23,43,44,0.16)] md:grid-cols-2"
      aria-label="宠物洗护预约表单"
      onSubmit={handleSubmit}
    >
      <label className="grid gap-2 text-sm font-black text-[#172b2c]">
        主人姓名
        <input className={inputClass} type="text" name="owner" placeholder="例如：李女士" />
      </label>
      <label className="grid gap-2 text-sm font-black text-[#172b2c]">
        联系电话
        <input className={inputClass} type="tel" name="phone" placeholder="用于确认预约" />
      </label>
      <label className="grid gap-2 text-sm font-black text-[#172b2c]">
        宠物类型
        <select className={inputClass} name="pet" defaultValue="小型犬">
          <option>小型犬</option>
          <option>中大型犬</option>
          <option>短毛猫</option>
          <option>长毛猫</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-black text-[#172b2c]">
        期望时段
        <input className={inputClass} type="datetime-local" name="time" />
      </label>
      <label className="grid gap-2 text-sm font-black text-[#172b2c] md:col-span-2">
        需要特别说明
        <textarea
          className={`${inputClass} resize-y`}
          name="notes"
          rows={4}
          placeholder="怕吹风、皮肤敏感、毛结位置等"
        />
      </label>
      <p className="min-h-[22px] text-sm font-black text-[#167b83] md:col-span-2" aria-live="polite">
        {status}
      </p>
      <button
        className="inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full border-0 bg-[#f47f64] px-6 font-black text-white shadow-[0_12px_28px_rgba(244,127,100,0.34)] transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#f47f64]/45 md:col-span-2"
        type="submit"
      >
        提交预约
      </button>
    </form>
  );
}
