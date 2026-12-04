import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do I get started?",
    a: "Start your free trial by sending your pharmacy and manager details. Our team reviews each request. Once it is approved, your 14-day trial begins and your manager receives a temporary password by email, signs in, and creates accounts for the rest of the team.",
  },
  {
    q: "How does the free trial work?",
    a: "Every pharmacy gets 14 days free, with up to 5 staff accounts and 2 branches. No payment details are needed. We email you and show a notice in the app 7, 3 and 1 days before the trial ends. If you have not chosen a plan by then, your pharmacy and staff accounts are disabled until you do. Your data is kept.",
  },
  {
    q: "How do I pay and change my plan?",
    a: "There is no card payment. Choose a plan in Billing and we email you an invoice. Pay using the details on it, enter your payment reference in the app, and our team confirms the payment. Your plan changes as soon as it is confirmed. You can upgrade or renew from Billing at any time.",
  },
  {
    q: "Is AI forecasting included in every plan?",
    a: "Yes. AI-enhanced forecasting is part of every plan, including the free trial. Forecasting is live today: it reads each medicine's last 30 days of demand, projects how long your stock will last, and gives a plain reorder recommendation with a confidence level. The AI model is being added on top of this and will reach every plan at no extra cost.",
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
    q: "Which plan should I choose?",
    a: "Starter suits a single pharmacy with up to 3 staff accounts. Professional gives you 10 staff accounts and 2 branches, plus full movement history and priority support. Network is for groups of pharmacies and clinics: we agree the number of staff and branches with you, and add guided onboarding and a dedicated contact.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 bg-secondary/50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
        <div>
          <h2 className="font-landing text-3xl font-extrabold tracking-tight sm:text-4xl">
            Common questions
          </h2>
          <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted-foreground">
            Something not covered here? Start your free trial and ask our team
            during onboarding.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border bg-card px-6 shadow-card"
        >
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className={i === faqs.length - 1 ? "border-b-0" : ""}
            >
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
