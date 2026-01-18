import { Zap, Users, BarChart3, HeartHandshake, Microscope, Clock } from 'lucide-react';

const differentials = [
  {
    icon: Zap,
    title: 'Foco em Performance Real',
    description: 'Treinos desenhados para gerar adaptações fisiológicas reais: força, potência e resistência.',
  },
  {
    icon: Microscope,
    title: 'Biomecânica Aplicada',
    description: 'Análise detalhada do movimento para prevenir lesões e maximizar a eficiência de cada repetição.',
  },
  {
    icon: BarChart3,
    title: 'Progressão de Carga',
    description: 'Planejamento de longo prazo para garantir que você nunca estagne nos seus resultados.',
  },
  {
    icon: HeartHandshake,
    title: 'Técnica e Segurança',
    description: 'Acompanhamento rigoroso da execução dos movimentos para garantir longevidade no esporte.',
  },
  {
    icon: Users,
    title: 'Experiência Prática',
    description: 'Anos de experiência no chão da academia, treinando desde iniciantes até atletas.',
  },
  {
    icon: Clock,
    title: 'Otimização de Tempo',
    description: 'Treinos eficientes que entregam resultado máximo no tempo que você tem disponível.',
  },
];

const DifferentialsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-semibold uppercase tracking-widest mb-4">
            Diferenciais
          </p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6">
            POR QUE <span className="text-gradient">ESCOLHER</span> MEU TRABALHO?
          </h2>
          <p className="text-lg text-muted-foreground">
            Mais do que passar exercícios, meu foco é construir um corpo forte, funcional e estético através de uma metodologia sólida.
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {differentials.map((item) => (
            <div
              key={item.title}
              className="text-center p-8 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
