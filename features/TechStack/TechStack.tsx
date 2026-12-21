import { Fragment } from "react";
import { SectionLabel } from "@ppaop/components/ui/SectionLabel";
import { TECH_STACK } from "./constants";

export const TechStack = () => (
  <section
    id="stack"
    aria-labelledby="stack-heading"
    className="page-container scroll-mt-4"
  >
    <div className="border-paper pl-gutter max-md:pr-gutter grid grid-cols-1 gap-y-5 border-t pt-6 pb-[clamp(72px,8vw,112px)] md:grid-cols-12 md:gap-x-6">
      <div className="reveal flex flex-col gap-2.5 md:col-span-3">
        <SectionLabel>(01)</SectionLabel>
        <h2
          id="stack-heading"
          className="font-display m-0 text-[22px] leading-[1.05] font-bold uppercase"
        >
          Tech
          <br />
          Stack
        </h2>
      </div>
      <dl className="reveal-stagger border-line m-0 flex flex-col border-b md:col-span-9">
        {TECH_STACK.map(({ category, items }) => (
          <div
            key={category}
            className="border-line grid grid-cols-1 items-baseline gap-y-1.5 border-t py-3.5 md:grid-cols-12 md:gap-x-6"
          >
            <dt className="label-mono text-muted md:col-span-2">{category}</dt>
            <dd className="md:pr-gutter m-0 text-xl leading-[1.4] font-medium tracking-[-0.01em] md:col-span-10">
              {items.map((item, index) => (
                <Fragment key={item}>
                  {index > 0 && (
                    <>
                      <span aria-hidden="true" className="text-faint">
                        {" / "}
                      </span>
                      <span className="sr-only">, </span>
                    </>
                  )}
                  {item}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
