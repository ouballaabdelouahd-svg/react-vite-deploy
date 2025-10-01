import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-bg.jpg';
import plasticMachine from '@/assets/plastic-machine.jpg';
import containerLoading from '@/assets/container-loading.jpg';
import engravingMachine from '@/assets/engraving-machine.jpg';
import insulationWarehouse from '@/assets/insulation-warehouse.jpg';

const Index = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const images = [plasticMachine, containerLoading, engravingMachine, insulationWarehouse];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  const overlappingWords = [
    'Transformation plastique',
    'Import-export',
    'Solutions de couverture',
    'Isolation',
    'Gravage',
    'Découpe laser',
    'Produits finis',
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/70 to-background/90" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          {/* Overlapping Words Animation */}
          <div className="mb-8 min-h-[120px] flex items-center justify-center">
            <div className="relative">
              {overlappingWords.map((word, index) => (
                <div
                  key={index}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
                  style={{
                    animation: `fadeInOut 14s infinite`,
                    animationDelay: `${index * 2}s`,
                    opacity: 0,
                  }}
                >
                  <span className="text-2xl md:text-4xl font-bold text-white drop-shadow-lg">
                    {word}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-xl">
            Business Battle Group
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-12 drop-shadow-lg">
            C'est bien plus qu'un nom : c'est une vision, une énergie et un engagement collectif.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/about">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Découvrir notre entreprise
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white hover:bg-white hover:text-primary backdrop-blur-sm"
              >
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>

        <style>{`
          @keyframes fadeInOut {
            0%, 12%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
            14%, 26% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            28% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
          }
        `}</style>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Votre partenaire en solutions industrielles
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Depuis avril 2025, Business Battle Group incarne l'excellence dans la transformation plastique, 
              l'isolation et les solutions de couverture. Basée à Casablanca, notre entreprise combine expertise 
              technique et vision internationale pour offrir des solutions innovantes adaptées aux besoins du marché.
            </p>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {images.map((image, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-lg shadow-lg transition-all duration-500 ${
                  currentImageIndex === index ? 'ring-4 ring-accent scale-105' : 'opacity-75'
                }`}
              >
                <img
                  src={image}
                  alt={`Activité ${index + 1}`}
                  className="w-full h-64 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins en plasturgie, isolation ou couverture.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Demander un devis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;