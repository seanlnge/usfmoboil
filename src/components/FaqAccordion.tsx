import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from "~/components/ui/accordion";

const faqItems = [
	{
		value: "item-1",
		question: "What is included in the $87 price?",
		answer:
			"Our flat rate includes full-synthetic oil (API SP Certified), a new OEM-rated oil filter, and labor. There are no hidden charges or upsells.",
	},
	{
		value: "item-2",
		question: "Where do you do the oil change?",
		answer:
			"We operate at popup locations near campus. When you book, we'll send you the exact address — it'll be within about 5 minutes of where you live.",
	},
	{
		value: "item-3",
		question: "How long does it take?",
		answer:
			"Most oil changes are done in about 20 minutes. You can wait with the car or come back — totally up to you.",
	},
	{
		value: "item-4",
		question: "Do I need to be there the whole time?",
		answer:
			"We just need access to your vehicle (keys) to pop the hood and verify the work. You can hand us the keys and grab a coffee or head to class — we'll text you when it's done.",
	},
	{
		value: "item-5",
		question: "Are you insured?",
		answer:
			"Yes — Moboil is fully insured. We carry general liability insurance so your vehicle is protected while we work.",
	},
	{
		value: "item-6",
		question: "How does this compare to Jiffy Lube or Valvoline?",
		answer:
			"At $87 for full-synthetic oil with an OEM-rated filter, we're priced competitively with major chains — but you don't have to drive across town or wait in a lobby. We're set up minutes from where you live and done in under 30 minutes.",
	},
] as const;

export function FaqAccordion() {
	return (
		<Accordion type="single" collapsible className="w-full">
			{faqItems.map((item) => (
				<AccordionItem key={item.value} value={item.value} className="border-white/10">
					<AccordionTrigger className="text-lg hover:no-underline hover:text-emerald-400 text-slate-200">
						{item.question}
					</AccordionTrigger>
					<AccordionContent className="text-slate-400 text-base leading-relaxed">
						{item.answer}
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	);
}
