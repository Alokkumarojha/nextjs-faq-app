import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function page() {
  const faq = [
    {
      id: 1,
      question: "What is Next.js?",
      answer:
        "Next.js is a React framework used for building modern full-stack web applications.",
    },

    {
      id: 2,
      question: "What is shadcn/ui?",
      answer:
        "shadcn/ui provides beautifully designed and reusable UI components for React and Next.js projects.",
    },

    {
      id: 3,
      question: "Why use Tailwind CSS?",
      answer:
        "Tailwind CSS helps build modern responsive designs quickly using utility classes.",
    },

    {
      id: 4,
      question: "Is Next.js good for SEO?",
      answer:
        "Yes. Next.js supports server-side rendering and static generation which improves SEO.",
    },
  ];
  return (
    <div className="min-h-screen flex items-center justify-center">
      <main className="w-full max-w-2xl rounded-2xl p-6 shadow-lg">
        <Accordion type="single" collapsible className="w-full">
          {faq.map((item) => (
            <AccordionItem key={item.id} value={`item-${item.id}`}>
              <AccordionTrigger className="text-lg font-semibold">
                {item.question}
              </AccordionTrigger>

              <AccordionContent className="text-sm text-gray-600 leading-6">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </main>
    </div>
  );
}

export default page;
