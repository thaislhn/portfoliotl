import { CustomCursor } from '../components/CustomCursor';
import { Header } from '../components/Header';
import DelicateAsciiDots from '../components/DelicateAsciiDots';
import SimpleImageRipple from '../components/SimpleImageRipple';

export function About() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <CustomCursor />

     {/* 🎨 EFFET ASCII INTERACTIF - Arrière-plan animé */}
      <DelicateAsciiDots 
        backgroundColor="#0a3f3f"
        textColor="120, 160, 160"
        gridSize={80}
        removeWaveLine={true}
        animationSpeed={0.75}
      />

      {/* Grain overlay */}
      <div
        className="fixed inset-0 z-0 opacity-80"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,255,255,0.05) 1px, rgba(255,255,255,0.05) 2px),
            repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(0,0,0,0.03) 1px, rgba(0,0,0,0.03) 2px)
          `,
          mixBlendMode: 'overlay',
        }}
      />

      <Header />

      {/* Contenu simple */}
      <div className="relative z-10 px-8 md:px-32 pt-32 pb-20 max-w-[1440px] font-stack">
        
        {/* Layout: gauche + photo droite */}
        <div className="flex justify-between items-start mb-32">
          
          {/* Gauche: Nom + Email */}
          <div>
            {/* 📝 TAILLE DU NOM - Modifiable ici */}
            <h1 className="text-white text-4xl md:text-6xl lg:text-6xl mb-8 font-light tracking-tight">
              Thaïs L'Hocine
            </h1>
            
            {/* 📝 TAILLE DE L'EMAIL - Modifiable ici */}
            <a 
              href="mailto:thais.lhocine@edu.gobelins.fr"
              className="block text-white text-lg md:text-xl lg:text-2xl underline hover:opacity-70 transition-opacity"
            >
              thais.lhocine@edu.gobelins.fr
            </a>
          </div>

          {/* Droite: Photo */}
          {/* 🌊 IMAGE INTERACTIVE - Photo de profil avec effet */}
          <SimpleImageRipple 
            className="hidden md:block w-[280px] lg:w-[313px] h-[340px] lg:h-[380px]"
            imageUrl="https://images.unsplash.com/photo-1758600587839-56ba05596c69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwbmV1dHJhbHxlbnwxfHx8fDE3NzE1MTExNzh8MA&ixlib=rb-4.1.0&q=80&w=600"
          />
        </div>

        {/* Liens */}
        {/* 📝 TAILLE DES LIENS - Modifiable ici */}
        <div className="space-y-6 text-white text-xl md:text-2xl lg:text-3xl">
          
          <a 
            href="/cv-thais-lhocine.pdf"
            download
            className="block hover:opacity-70 transition-opacity"
          >
            CV ↘
          </a>
          
          <a 
            href="https://linkedin.com/in/thaislhocine"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:opacity-70 transition-opacity"
          >
            linkedin ↘
          </a>
          
          <a 
            href="https://instagram.com/thais.lhocine"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:opacity-70 transition-opacity"
          >
            instagram ↘
          </a>
        </div>

      </div>
    </div>
  );
}