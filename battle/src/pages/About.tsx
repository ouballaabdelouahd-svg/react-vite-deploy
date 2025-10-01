import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ValueCard from '@/components/ValueCard';
import { Shield, Lightbulb, Zap, Target, Users, Award } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Target,
      title: 'Expertise technique',
      description: 'Maîtrise complète de la plasturgie, isolation et couverture',
    },
    {
      icon: Users,
      title: 'Portée internationale',
      description: 'Import-export et logistique à l\'échelle mondiale',
    },
    {
      icon: Award,
      title: 'Valeurs humaines',
      description: 'Confiance, créativité et innovation au cœur de nos actions',
    },
  ];

  const activities = [
    'Transformation & fabrication plastique',
    'Distribution et import-export',
    'Plaques de toiture & couverture',
    'Produits d\'isolation',
  ];

  const values = [
    {
      icon: Shield,
      title: 'Transparence & confiance',
      description: 'Des relations basées sur l\'honnêteté et la fiabilité',
    },
    {
      icon: Lightbulb,
      title: 'Curiosité & créativité',
      description: 'Une approche innovante pour chaque défi',
    },
    {
      icon: Zap,
      title: 'Solutions innovantes',
      description: 'Recherche constante de l\'excellence technique',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-center">
            À propos de nous
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
            Découvrez l'histoire, la mission et les valeurs qui font de Business Battle Group 
            votre partenaire de confiance
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Qui sommes-nous ?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Business Battle Group, c'est bien plus qu'un nom : c'est une vision, une énergie et un 
              engagement collectif. Fondée en avril 2025 à Casablanca, notre entreprise s'impose comme 
              un acteur dynamique et innovant dans le domaine de la plasturgie, des solutions de couverture 
              et de l'isolation.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nous incarnons la rencontre entre expertise technique, innovation et service client d'excellence. 
              Notre ambition : transformer chaque défi en opportunité, chaque projet en réussite.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Notre Mission
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Allier innovation et efficacité pour fournir des solutions plastiques et isolantes de haute 
              qualité, adaptées à un marché en constante évolution. Nous nous engageons à être le partenaire 
              de confiance de nos clients, en offrant des produits durables et des services exceptionnels.
            </p>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              Nos Activités
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors"
                >
                  <div className="h-3 w-3 bg-accent rounded-full flex-shrink-0" />
                  <span className="text-lg font-medium text-foreground">{activity}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <p className="text-2xl font-bold text-foreground">
                <span className="underline decoration-accent decoration-4">
                  "On couvre tout… sauf vos bêtises !"
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Nos Valeurs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <ValueCard
                key={index}
                icon={value.icon}
                title={value.title}
                description={value.description}
              />
            ))}
          </div>
          <div className="mt-12 max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ces valeurs guident chacune de nos décisions et actions. Elles sont au cœur de notre identité 
              et de notre engagement envers l'excellence et la rapidité dans tout ce que nous entreprenons.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;