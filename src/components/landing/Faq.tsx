import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do I get started?",
    a: "Request access with your pharmacy and manager details. Our team reviews each request. Once it is approved, your manager receives a temporary password by email, signs in, and creates accounts for the rest of the team.",
  },
  {
    q: "Who can see my pharmacy's data?",
    a: "Only people in your pharmacy, based on their role. Managers and staff see their own pharmacy and nothing else. The MedStock team can view a pharmacy's inventory to onboard and support it.",
  },
  {
    q: "How do alerts work?",
    a: "MedStock checks stock levels and expiry dates every hour. You set minimum, reorder and maximum levels for each medicine. Expiry warnings begin 30 days ahead and become more urgent at 14 and 7 days. Out-of-stock and low-stock alerts clear once stock is recorded.",
  },
  {
    q: "What happens when a medicine is rejected?",
    a: "The manager gives a reason, and the entry stays out of your inventory. Staff can see the reason and submit a corrected entry.",
  },
  {
    q: "Is AI forecasting available now?",
    a: "Forecasts today are based on your pharmacy's average daily demand over the last 30 days, and they come with a plain reorder recommendation. AI-enhanced predictions are in development.",
  },
  {
    q: "Which plan should I choose?",
    a: "Starter suits a pharmacy with a small team and a modest range of medicines. Professional adds forecasting, full movement history and room to grow. Network is for groups of pharmacies and clinics that want guided onboarding and a dedicated contact.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 bg-secondary/50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
        <div>
          <h2 className="font-landing text-3xl font-extrabold tracking-tight sm:text-4xl">Common questions</h2>
          <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted-foreground">
            Something not covered here? Request access and ask our team during onboarding.
          </p>
        </div>

        <Accordion type="single" collapsible className="rounded-2xl border bg-card px-6 shadow-card">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className={i === faqs.length - 1 ? "border-b-0" : ""}>
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
