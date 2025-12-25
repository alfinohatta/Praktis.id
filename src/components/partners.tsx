import { cn } from "@/lib/utils";

const partners = [
  "Tokopedia",
  "Shopee",
  "Gojek",
  "Grab",
  "JNE",
  "SiCepat",
  "Traveloka",
  "Bukalapak",
];

const partners2 = [
  "Bank BCA",
  "Bank Mandiri",
  "Telkomsel",
  "Indosat",
  "XL Axiata",
  "Unilever",
  "Mayora",
  "Indofood",
];

const PartnerLogo = ({ name }: { name: string }) => (
  <li className="flex items-center justify-center text-center mx-4">
    <span className="text-2xl font-bold text-muted-foreground/80 tracking-wider">
      {name}
    </span>
  </li>
);

const InfiniteScroller = ({
  children,
  speed,
  direction,
}: {
  children: React.ReactNode;
  speed: "normal" | "slow";
  direction: "left" | "right";
}) => (
  <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
    <ul
      className={cn(
        "flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-scroll",
        direction === "right" ? "flex-row-reverse" : "",
        speed === "slow" ? "duration-[60s]" : "duration-[40s]"
      )}
    >
      {children}
    </ul>
  </div>
);

export function Partners() {
  return (
    <section id="partners" className="py-20 lg:py-32">
      <div className="container mx-auto">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <h2 className="text-4xl font-black tracking-tighter lg:text-5xl font-headline">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground font-light">
            We partner with the best in the industry to drive mutual growth and deliver exceptional value to our customers.
          </p>
        </div>
        <div className="relative flex flex-col gap-4">
          <div
            className="absolute inset-0 bg-grid-slate-900/[0.04] bg-top [mask-image:linear-gradient(0deg,transparent,black)] dark:bg-grid-slate-100/[0.03]"
            style={{ backgroundPositionY: "-31px" }}
          ></div>

          {/* Lane 1 */}
          <InfiniteScroller speed="normal" direction="left">
            <>
              {partners.map((name, i) => (
                <PartnerLogo key={`${name}-${i}`} name={name} />
              ))}
              {partners.map((name, i) => (
                <PartnerLogo key={`${name}-${i}-2`} name={name} />
              ))}
            </>
          </InfiniteScroller>

          {/* Lane 2 */}
          <InfiniteScroller speed="slow" direction="right">
            <>
              {partners2.map((name, i) => (
                <PartnerLogo key={`${name}-${i}`} name={name} />
              ))}
              {partners2.map((name, i) => (
                <PartnerLogo key={`${name}-${i}-2`} name={name} />
              ))}
            </>
          </InfiniteScroller>
        </div>
      </div>
    </section>
  );
}
