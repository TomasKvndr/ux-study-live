import svgPaths from "./svg-v5ga8t8ww8";

function Frame() {
  return (
    <div className="bg-[#222] content-stretch flex gap-[16px] items-start px-[16px] py-[24px] relative rounded-[8px] shrink-0 w-[549px]">
      <div aria-hidden="true" className="absolute border border-[rgba(186,161,118,0.3)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="error">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p426380} fill="var(--fill-0, #DE2424)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Lexend:ExtraLight',sans-serif] font-extralight justify-center leading-[24px] relative self-stretch shrink-0 text-[#f5f5f5] text-[0px] text-[16px] w-[443px] whitespace-pre-wrap">
        <p className="font-['Lexend:Medium',sans-serif] font-medium mb-0">{`Sterile "Clinical" Atmosphere `}</p>
        <p className="mb-0">&nbsp;</p>
        <p>The generic white background and standard typography felt indistinguishable from a public hospital or a dental practice, failing to justify premium pricing.</p>
      </div>
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex items-start justify-center pb-[11px] pt-[2px] px-[11px] relative rounded-[100px] shrink-0" data-name="state-layer">
      <div className="bg-[#19c11f] rounded-[2px] shrink-0 size-[18px]" data-name="container" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[24px] top-[calc(50%-3.5px)]" data-name="check_small">
        <div className="absolute bottom-[31.67%] left-1/4 right-1/4 top-[29.17%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 9.4">
            <path d={svgPaths.p35d39780} fill="var(--fill-0, white)" id="icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#222] content-stretch flex gap-[16px] items-start px-[16px] py-[24px] relative rounded-[8px] shrink-0 w-[549px]">
      <div aria-hidden="true" className="absolute border border-[rgba(186,161,118,0.3)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <StateLayer />
      <div className="flex flex-col font-['Lexend:ExtraLight',sans-serif] font-extralight justify-center leading-[24px] relative self-stretch shrink-0 text-[#f5f5f5] text-[0px] text-[16px] w-[443px] whitespace-pre-wrap">
        <p className="font-['Lexend:Medium',sans-serif] font-medium mb-0">Aspirational Lifestyle Branding</p>
        <p className="mb-0">&nbsp;</p>
        <p>{`The 'Dark Mode' aesthetic with gold accents reframes the service from a 'medical procedure' to a 'lifestyle upgrade', aligning with the expectations of the Instagram clientele.`}</p>
      </div>
    </div>
  );
}

export default function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-between relative size-full">
      <Frame />
      <Frame1 />
    </div>
  );
}