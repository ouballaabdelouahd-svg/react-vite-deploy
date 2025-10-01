import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { Factory, Home, Shield } from 'lucide-react';
import plasticProducts from '@/assets/plastic-products.jpg';
import roofingProducts from '@/assets/roofing-products.jpg';
import insulationProducts from '@/assets/insulation-products.jpg';

const Services = () => {
  const services = [
    {
      icon: Factory,
      title: 'Transformation plasturgique',
      description:
        'Fabrication de produits plastiques sur mesure adaptés à vos besoins spécifiques. Nous maîtrisons l\'ensemble du processus de transformation, du design à la production finale.',
      image: plasticProducts,
    },
    {
      icon: Home,
      title: 'Solutions de couverture',
      description:
        'Plaques PVC, polycarbonate et autres matériaux robustes pour toitures industrielles et commerciales. Des solutions durables et résistantes aux conditions climatiques.',
      image: roofingProducts,
    },
    {
      icon: Shield,
      title: 'Produits d\'isolation',
      description:
        'Laine de roche, laine de verre, fibre céramique (CeraBlanket, vrac, CeraBoard) pour une isolation thermique et phonique optimale de vos installations.',
      image: insulationProducts,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-center">
            Produits & Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
            Nos solutions sont pensées pour allier performance, durabilité et disponibilité, 
            que ce soit à l'échelle locale ou internationale
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                image={service.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-16">
            {/* Plasturgie */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center">
                <Factory className="h-8 w-8 text-primary mr-3" />
                Transformation plasturgique
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Notre atelier de transformation plastique dispose d'équipements de pointe pour répondre 
                à tous vos besoins :
              </p>
              <ul className="space-y-2 ml-6">
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  Injection plastique pour pièces techniques
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  Thermoformage pour emballages et composants
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  Gravage laser et découpe de précision
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  Finition et assemblage de produits finis
                </li>
              </ul>
            </div>

            {/* Couverture */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center">
                <Home className="h-8 w-8 text-primary mr-3" />
                Solutions de couverture
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Nous proposons une gamme complète de matériaux pour toitures adaptés à tous types 
                de bâtiments :
              </p>
              <ul className="space-y-2 ml-6">
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  Plaques PVC ondulées et trapézoïdales
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  Polycarbonate transparent et translucide
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  Accessoires de fixation et d'étanchéité
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  Conseil technique et accompagnement projet
                </li>
              </ul>
            </div>

            {/* Isolation */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center">
                <Shield className="h-8 w-8 text-primary mr-3" />
                Produits d'isolation
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Notre gamme d'isolants répond aux exigences les plus strictes en matière de performance 
                thermique et phonique :
              </p>
              <ul className="space-y-2 ml-6">
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  <strong>Laine de roche :</strong> Résistance au feu et isolation acoustique
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  <strong>Laine de verre :</strong> Efficacité thermique et économie d'énergie
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  <strong>CeraBlanket :</strong> Fibre céramique pour hautes températures
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  <strong>CeraBoard :</strong> Panneaux rigides pour applications industrielles
                </li>
                <li className="text-muted-foreground flex items-start">
                  <span className="text-accent mr-2">▪</span>
                  <strong>Vrac :</strong> Isolation par soufflage pour combles et cavités
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Besoin d'informations sur nos produits ?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Notre équipe est à votre disposition pour vous conseiller et vous accompagner dans le choix 
            des solutions les plus adaptées à votre projet.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-colors"
          >
            Demander un devis gratuit
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;