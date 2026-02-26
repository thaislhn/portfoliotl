import { motion, useScroll, useTransform } from 'motion/react';
import { Link, useParams, useNavigate } from 'react-router';
import { useEffect, useRef } from 'react';
import { CustomCursor } from '../components/CustomCursor';

const projectsData = {
  bnf: {
    title: 'BNF',
    subtitle: 'Les Évangiles de la Sainte-Chapelle',
    category: 'Borne interractive',
    description: 'dans le cadre d\'un partenariat entre gobelins et la BNF de richelieu nous avons du développé une borne interractive.',
    detailDescription: 'L\'interface développée pour la BNF combine des algorithmes de génération d\'images avec une navigation intuitive. Les visiteurs peuvent explorer les détails microscopiques des manuscrits tout en bénéficiant d\'analyses automatisées des motifs et des symboles présents dans les enluminures.',
    designer: 'Thaïs L\'Hocine',
    role: 'Creative Developer',
    completed: '2026',
    url: 'bnf.fr',
    projectUrl: 'https://projets.gobelins-pedago.fr/dnmade-bnf/dnmade2-bnf-2025/html/views/book-restauration.html',
    heroImage: 'iconbnf.png',
    logo: 'logobnf.png',
    processImages: ['https://res.cloudinary.com/diai5g2u8/image/upload/v1772114116/iconbnf_wmcpje.png', 'https://res.cloudinary.com/diai5g2u8/image/upload/v1772114116/photobnf2_zrvxln.png', 'https://res.cloudinary.com/diai5g2u8/image/upload/v1772114116/photobnf1_gm1iaz.png'],
    // 📝 REMPLACE PAR TON VRAI LIEN YOUTUBE BNF
    videoUrl: 'https://youtu.be/tLncJHN3w2M',
    colors: ['#f8a500', '#252525', '#e9e3d8'],
    typography: 'Theano Didot',
    nextProject: { title: 'Date Mark', slug: 'date-mark' },
  },
  'date-mark': {
    title: 'Date Mark',
    subtitle: 'Application Design',
    category: 'Application Design',
    description: 'Design d\'une application moderne pour la gestion de dates et dévénements.',
    detailDescription: 'Application mobile conçue avec une interface intuitive pour faciliter la planification et l\'organisation.',
    designer: 'Thaïs L\'Hocine',
    role: 'UI/UX Designer',
    completed: '2025',
    url: 'datemark.app',
    heroImage: 'icondatemakr',
    logo: 'icondatemakr',
    videoUrl: 'https://youtube.com/shorts/LyqrKTk2STE',
    colors: ['#000000', '#ffffff'],
    typography: 'Inter',
    nextProject: { title: 'Pochette CD', slug: 'pochette-cd' },
  },
  'pochette-cd': {
    title: 'Pochette CD',
    subtitle: 'Graphic Design & 3D',
    category: 'Graphic Design & 3D',
    description: 'Dans le cadre d\'un projet à l\'école, on devait créer la pochette d\'un artiste. J\'ai choisi la cover réalisée par une artiste, puis de la transformer en y ajoutant mes propres éléments.',
    detailDescription: 'J\'ai travaillé en mélangeant mes propres dessins et textures avec des retouches, en passant par Illustrator, InDesign et Photoshop. Je voulais trouver une façon originale de présenter ma cover.',
    designer: 'Thaïs L\'Hocine',
    role: 'Graphic Designer & 3D Artist',
    completed: '2025',
    url: '',
    heroImage: 'https://res.cloudinary.com/diai5g2u8/image/upload/v1756480882/mockup_pochette1_nmwmia.jpg',
    processImages: [
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1756480882/mockup_pochette1_nmwmia.jpg',
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1755268100/mock_up_cd_iiiz03.jpg',
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1756480837/mock_klwezr.png',
    ],
    nextProject: { title: 'Underdog', slug: 'underdog' },
  },
  'underdog': {
    title: 'Underdog',
    subtitle: 'Stage & Web Design',
    category: 'Stage & Web Design',
    description: 'Lors de mon stage chez UnderDog, j\'ai participé à la gestion des annonces en ligne.',
    detailDescription: 'Je prenais en photo les appareils, les détourais puis préparais leur mise en page avant publication. J\'ai également conçu plusieurs visuels graphiques à l\'aide d\'Illustrator et contribué à la mise en ligne du site sur WordPress.',
    designer: 'Thaïs L\'Hocine',
    role: 'Stagiaire Designer & Web',
    completed: '2024',
    url: 'underdog.fr',
    heroImage: 'https://res.cloudinary.com/diai5g2u8/image/upload/v1756575612/Capture_d_%C3%A9cran_2025-08-30_%C3%A0_19.20.38_llrmp6.png',
    processImages: [
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1756575612/Capture_d_%C3%A9cran_2025-08-30_%C3%A0_19.20.38_llrmp6.png',
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1756575611/Capture_d_%C3%A9cran_2025-08-30_%C3%A0_19.20.48_bnytps.png',
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1756575603/Capture_d_%C3%A9cran_2025-08-30_%C3%A0_19.21.29_znjqca.png',
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1756575617/Capture_d_%C3%A9cran_2025-08-30_%C3%A0_19.21.42_bsoqyl.png',
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1756575618/Capture_d_%C3%A9cran_2025-08-30_%C3%A0_19.21.53_rnid5p.png',
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1756575614/Capture_d_%C3%A9cran_2025-08-30_%C3%A0_19.20.57_zwqgxo.png',
      'https://res.cloudinary.com/diai5g2u8/image/upload/v1756575631/Capture_d_%C3%A9cran_2025-08-30_%C3%A0_19.21.13_ashakj.png',
    ],
  },
};

// ── Variantes d'animation réutilisables ──────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.6, 0.01, 0.05, 0.95] } },
};
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7 } },
};

// ── Vidéo iPhone ─────────────────────────────────────────────────────────────
function IPhoneVideo({ videoUrl }: { videoUrl: string }) {
  const getEmbed = (url: string) => {
    if (url.includes('youtube.com/embed/')) return url;
    const m = url.match(/(?:shorts\/|v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (m) return `https://www.youtube.com/embed/${m[1]}?autoplay=1&loop=1&mute=1&controls=0&playlist=${m[1]}&playsinline=1&rel=0&modestbranding=1`;
    return url;
  };
  return (
    <div className="overflow-hidden rounded-2xl shadow-2xl" style={{ width: '480px', aspectRatio: '9/19.5' }}>
      <iframe src={getEmbed(videoUrl)} className="w-full h-full" style={{ border: 'none' }} allow="autoplay; encrypted-media" title="App preview" />
    </div>
  );
}

// ── Vidéo cinématique BNF ────────────────────────────────────────────────────
function CinematicVideo({ videoUrl }: { videoUrl: string }) {
  const getEmbed = (url: string) => {
    if (url.includes('youtube.com/embed/')) return url;
    const m = url.match(/(?:shorts\/|v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
    if (m) return `https://www.youtube.com/embed/${m[1]}?autoplay=1&loop=1&mute=1&controls=0&playlist=${m[1]}&playsinline=1&rel=0&modestbranding=1`;
    return url;
  };
  return (
    <div className="w-full max-w-5xl overflow-hidden rounded-2xl shadow-2xl" style={{ aspectRatio: '16/9' }}>
      <iframe src={getEmbed(videoUrl)} className="w-full h-full" style={{ border: 'none' }} allow="autoplay; encrypted-media" title="BNF preview" />
    </div>
  );
}

// ── Composant principal ──────────────────────────────────────────────────────
export function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = slug ? projectsData[slug as keyof typeof projectsData] : null;
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax léger sur le titre hero
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 300], [0, -40]);
  const titleOpacity = useTransform(scrollY, [0, 250], [1, 0.3]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <CustomCursor />
        <div className="text-center">
          <h1 className="text-4xl mb-4 text-[#0f1]">Project not found</h1>
          <Link to="/" className="text-white underline">Return home</Link>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="bg-black min-h-screen text-white overflow-x-hidden">
      <CustomCursor />

      {/* ── RIDEAU D'ENTRÉE ultra-rapide ────────────────────────────── */}
      <motion.div
        key={slug}
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 0.22, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[100] bg-black pointer-events-none"
        style={{ transformOrigin: 'right center' }}
      />

      {/* ── BOUTON RETOUR ────────────────────────────────────────────── */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/')}
        className="fixed top-8 left-12 z-50 flex items-center gap-2 text-sm text-white hover:text-white/80 transition-colors group"
      >
        <motion.span
          className="text-xl"
          animate={{ x: [0, -3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          ←
        </motion.span>
        <span className="relative">
          retour
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
        </span>
      </motion.button>

      <div className="relative w-full">

        {/* ════════════════════════════════════════════════════════════ */}
        {/* HERO — Titre grand + description espacée (fidèle au Figma)  */}
        {/* ════════════════════════════════════════════════════════════ */}
        <section className="pt-32 pb-20 px-12 md:px-24">
        

          {/* Grand titre avec parallax au scroll */}
          <motion.h1
            style={{ y: titleY, opacity: titleOpacity }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: [0.6, 0.01, 0.05, 0.95] }}
            className="text-white font-light leading-none mb-16"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.95 }}
          >
            {project.title}
          </motion.h1>

          {/* Description — espacée vers le bas, légèrement indentée */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.95 }}
            className="text-white/60 text-base md:text-lg max-w-md leading-relaxed md:ml-4"
          >
            {project.description}
          </motion.p>
        </section>

        {/* ════════════════════════════════════════════════════════════ */}
        {/* CHARTE GRAPHIQUE — BNF & Date Mark                         */}
        {/* ════════════════════════════════════════════════════════════ */}
        {(slug === 'bnf' || slug === 'date-mark') && (
          <motion.section
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="px-12 md:px-24 py-20"
          >
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-white text-3xl md:text-4xl mb-16"
            >
              charte graphique
            </motion.h2>

            <div className="flex flex-col md:flex-row items-start gap-12 md:gap-20 mb-16">
              {/* Typo */}
              <div className="flex items-start gap-8">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="text-white text-8xl md:text-9xl"
                >
                  Aa
                </motion.div>
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 }}
                  className="text-white text-xs space-y-1 pt-6"
                >
                  <p>{'typography' in project ? project.typography : ''}</p>
                  <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
                  <p>abcdefghijklmnopqrstuvwxyz</p>
                  <p>1234567890/.?/%¨*_</p>
                </motion.div>
              </div>

              {/* Palette */}
              <div className="flex gap-4">
                {'colors' in project && project.colors.map((color: string, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scaleY: 0 }}
                    whileInView={{ opacity: 1, scaleY: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease: [0.6, 0.01, 0.05, 0.95] }}
                    viewport={{ once: true }}
                    className="w-16 h-40 border border-white/20"
                    style={{ backgroundColor: color, transformOrigin: 'bottom' }}
                  />
                ))}
              </div>

              {/* Logo */}
              {'logo' in project && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <img src={project.logo} alt={`${project.title} logo`} className="h-24 md:h-32 w-auto object-contain" />
                </motion.div>
              )}
            </div>

            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex justify-end"
            >
              <div className="text-white text-2xl rotate-90">↓</div>
            </motion.div>
          </motion.section>
        )}

        {/* ════════════════════════════════════════════════════════════ */}
        {/* VIDÉO IPHONE + DESCRIPTION — Date Mark                     */}
        {/* ════════════════════════════════════════════════════════════ */}
        {slug === 'date-mark' && 'videoUrl' in project && (
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="px-12 md:px-24 py-20 flex flex-col items-center gap-6"
          >
            <motion.p
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-white/40 text-xs tracking-widest uppercase mb-2"
            >
              aperçu de l'application
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: [0.6, 0.01, 0.05, 0.95] }}
              viewport={{ once: true }}
            >
              <IPhoneVideo videoUrl={project.videoUrl} />
            </motion.div>

            {/* Description collée juste sous la vidéo */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-white/60 text-sm md:text-base text-center max-w-xs leading-relaxed"
            >
              {project.detailDescription}
            </motion.p>
          </motion.section>
        )}

        {/* ════════════════════════════════════════════════════════════ */}
        {/* IMAGES PROCESS — BNF                                        */}
        {/* ════════════════════════════════════════════════════════════ */}
        {slug === 'bnf' && 'processImages' in project && (
          <section className="px-12 md:px-24 py-20 space-y-28">
            {project.processImages.map((url: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.6, 0.01, 0.05, 0.95] }}
                viewport={{ once: true, margin: '-80px' }}
                className={`max-w-3xl ${i % 3 === 0 ? '' : i % 3 === 1 ? 'ml-auto' : 'mx-auto'}`}
              >
                <img src={url} alt={`${project.title} ${i + 1}`} className="w-full h-auto rounded-lg shadow-2xl" />
              </motion.div>
            ))}
          </section>
        )}

        {/* ════════════════════════════════════════════════════════════ */}
        {/* VIDÉO CINÉMATIQUE + DESCRIPTION — BNF                      */}
        {/* ════════════════════════════════════════════════════════════ */}
        {slug === 'bnf' && 'videoUrl' in project && (
          <motion.section
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.6, 0.01, 0.05, 0.95] }}
            viewport={{ once: true, margin: '-60px' }}
            className="px-12 md:px-24 py-24 flex flex-col items-center gap-10"
          >
            <motion.p
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-white/40 text-xs tracking-widest uppercase"
            >
              aperçu du projet
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.6, 0.01, 0.05, 0.95] }}
              viewport={{ once: true }}
              className="w-full flex justify-center"
            >
              <CinematicVideo videoUrl={project.videoUrl} />
            </motion.div>

            {/* Description BNF sous la vidéo, même style que les autres */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-white/60 text-sm md:text-base text-center max-w-lg leading-relaxed"
            >
              {project.detailDescription}
            </motion.p>
          </motion.section>
        )}

        {/* ════════════════════════════════════════════════════════════ */}
        {/* IMAGES PROCESS — Pochette CD & Underdog                    */}
        {/* ════════════════════════════════════════════════════════════ */}
        {(slug === 'pochette-cd' || slug === 'underdog') && 'processImages' in project && (
          <section className="px-12 md:px-24 py-20 space-y-28">
            {project.processImages.map((url: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.6, 0.01, 0.05, 0.95] }}
                viewport={{ once: true, margin: '-80px' }}
                className={`max-w-3xl ${i % 3 === 0 ? '' : i % 3 === 1 ? 'ml-auto' : 'mx-auto'}`}
              >
                <img src={url} alt={`${project.title} ${i + 1}`} className="w-full h-auto rounded-lg shadow-2xl" />
              </motion.div>
            ))}
          </section>
        )}

        {/* ════════════════════════════════════════════════════════════ */}
        {/* DESCRIPTION DÉTAILLÉE — tous sauf BNF (déjà sous vidéo)   */}
        {/* et sauf Date Mark (déjà sous iPhone)                       */}
        {/* ════════════════════════════════════════════════════════════ */}
        {slug !== 'date-mark' && slug !== 'bnf' && (
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="px-12 md:px-24 py-20"
          >
            <p className="text-white/60 text-sm md:text-base max-w-md leading-relaxed">
              {project.detailDescription}
            </p>
          </motion.section>
        )}

        {/* ════════════════════════════════════════════════════════════ */}
        {/* PROJET SUIVANT                                              */}
        {/* ════════════════════════════════════════════════════════════ */}
        {'nextProject' in project && project.nextProject && (
          <motion.section
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="mt-32 py-20 px-12 md:px-24 text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-white/40 text-xs tracking-widest uppercase mb-10"
            >
              Projet suivant
            </motion.p>

            <Link to={`/project/${project.nextProject.slug}`} className="group inline-block">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.6, 0.01, 0.05, 0.95] }}
                viewport={{ once: true }}
                className="text-white font-display tracking-tight mb-12 transition-opacity group-hover:opacity-50"
                style={{ fontSize: 'clamp(3rem, 10vw, 10rem)', lineHeight: 0.9 }}
              >
                {project.nextProject.title}
              </motion.h2>

              <motion.div
                whileHover={{ y: 6 }}
                className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto backdrop-blur-sm group-hover:bg-white transition-all duration-300"
              >
                <span className="text-white text-2xl group-hover:text-black transition-colors">↓</span>
              </motion.div>
            </Link>
          </motion.section>
        )}

        {/* ════════════════════════════════════════════════════════════ */}
        {/* FOOTER                                                      */}
        {/* ════════════════════════════════════════════════════════════ */}
        <div className="bg-[#0f1] h-2 md:h-40 w-full flex items-center justify-center relative">
          <p className="text-black text-xs md:text-sm">© 2026 Developed by Thaïs L'Hocine</p>
          {slug === 'bnf' && 'projectUrl' in project && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-8 text-black text-s md:text-sm hover:underline"
            >
              Voir le projet →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}