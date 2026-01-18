import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        question: "Preciso treinar em uma academia específica?",
        answer: "Não. O treino é adaptado para o local onde você treina, seja academia comercial, box de crossfit ou condomínio. O importante é termos acesso aos equipamentos necessários."
    },
    {
        question: "Como funciona a consultoria online?",
        answer: "Você recebe seu treino via aplicativo com vídeos de todos os exercícios. Você filma suas execuções principais, me envia e eu faço a correção técnica e ajustes de carga."
    },
    {
        question: "Serve para iniciantes?",
        answer: "Com certeza! O iniciante é quem mais precisa de orientação para aprender a base correta e evitar vícios de movimento que podem causar lesões no futuro."
    },
    {
        question: "Com que frequência o treino muda?",
        answer: "Geralmente a cada 4 a 6 semanas, dependendo da sua adaptação e da fase da periodização. O objetivo é manter o estímulo sempre eficiente."
    },
    {
        question: "Quanto tempo para ver resultados?",
        answer: "Isso varia de pessoa para pessoa, mas com constância nos treinos e seguindo o protocolo, você começará a sentir aumento de força e resistência já nas primeiras 4 semanas."
    }
]

const FAQSection = () => {
    return (
        <section id="faq" className="py-16 lg:py-24 bg-background">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-primary font-semibold uppercase tracking-widest mb-4">
                        Dúvidas Frequentes
                    </p>
                    <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
                        PERGUNTAS <span className="text-gradient">COMUNS</span>
                    </h2>
                </div>

                <div className="max-w-2xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    )
}

export default FAQSection;
