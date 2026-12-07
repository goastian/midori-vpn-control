import { useLocale } from './i18n'
import type { TranslationTree, TranslationValue } from './locales'

// The public, prerendered redesign has Spanish and English URLs. The ten
// operational app catalogs remain independent and fully localized.
export const landingMessages: Record<'es' | 'en', TranslationTree> = {
  es: {
    pricingNav: 'Disponibilidad',
    pricingTitle: 'Antes de elegir un plan',
    featureCards: {
      noLogs: { title: 'Privacidad documentada', desc: 'Consulta el estado de la política de privacidad y los datos necesarios para prestar el servicio.' },
    },
    trustCards: {
      zeroLog: { title: 'Privacidad documentada', desc: 'Consulta la política de privacidad publicada por Astian. No afirmamos ausencia total de registros.' },
      gdpr: { title: 'Condiciones del servicio', desc: 'Consulta el estado de los términos y la política de privacidad antes de utilizar el servicio.' },
    },
    heroEyebrow: 'MidoriVPN, de Astian',
    newHeroTitle: 'MidoriVPN,',
    newHeroAccent: 'código abierto.',
    newHeroDescription: 'Una VPN basada en WireGuard, con una app de escritorio y una conexión independiente para el navegador.',
    skipContent: 'Saltar al contenido',
    downloadApp: 'Consultar disponibilidad',
    extensionCaptureAlt: 'Interfaz de la extensión MidoriVPN con la conexión desactivada.',
    extensionCaptureCaption: 'Vista previa de la extensión. No muestra una conexión activa.',
    principleSource: 'Código que puedes revisar',
    principleProtocol: 'Protocolo WireGuard',
    principleDevices: 'Tus dispositivos',
    principleSourceDetail: 'El proyecto está en GitHub.',
    principleProtocolDetail: 'La app de escritorio usa WireGuard.',
    principleDevicesDetail: 'Adminístralos desde tu cuenta Astian.',
    scrollExplore: 'Cómo usar MidoriVPN',
    pauseMotion: 'Pausar animaciones',
    resumeMotion: 'Activar animaciones',
    activityPreview: 'Vista ilustrativa de actividad',
    newFeaturesTitle: 'Qué puedes hacer con MidoriVPN',
    newFeaturesDescription: 'Conoce las funciones del proyecto. La disponibilidad depende del despliegue validado.',
    newTrustTitle: 'Puedes revisar cómo funciona.',
    newTrustDescription: 'El código de MidoriVPN está en GitHub. Puedes revisar su implementación y proponer cambios.',
    inspectCode: 'Ver el código en GitHub',
    readPrivacy: 'Consultar la política de privacidad de Astian',
    yourDevices: 'MidoriVPN Desktop',
    operatingSystem: 'Sistema operativo',
    newCtaTitle: 'Conoce el estado de MidoriVPN.',
    newCtaDescription: 'Consulta la disponibilidad del cliente y las condiciones antes de utilizar el servicio.',
    signInAstian: 'Entrar con Astian',
    everyday: {
      eyebrow: 'Cuándo usarla', title: 'En casa o cuando estás fuera.',
      description: 'Elige un caso para conocer el alcance de cada conexión.', choose: 'Explorar usos de MidoriVPN',
      wifi: { label: 'Wi-Fi compartida', summary: 'Desde una cafetería o un aeropuerto.', title: 'Cuando usas una red que no es tuya', description: 'La app de escritorio cifra el tráfico que se enruta por la VPN. Sigue siendo importante usar HTTPS y cuidar tus cuentas.' },
      travel: { label: 'De viaje', summary: 'Ubicaciones disponibles en tu cuenta.', title: 'Gestiona tu conexión fuera de casa', description: 'Cuando el servicio esté disponible, podrás elegir una ubicación validada y gestionar la conexión desde tu cuenta.' },
      devices: { label: 'Tus dispositivos', summary: 'Escritorio y navegador.', title: 'Dos conexiones independientes', description: 'El escritorio conecta las aplicaciones según sus rutas. La extensión solo cubre el navegador.' },
    },
    connection: {
      eyebrow: 'Dos formas de usar la VPN', title: 'Elige qué tráfico quieres conectar.',
      description: 'La app de escritorio y la extensión tienen conexiones independientes.',
      choose: 'Ver el alcance de cada opción', traffic: 'Qué conecta', where: 'Dónde se usa', start: 'Cómo empezar', scope: 'Alcance de la conexión', browserLabel: 'Navegador', appsLabel: 'Otras aplicaciones', included: 'Incluido', outside: 'Fuera del alcance',
      desktop: { name: 'Escritorio', title: 'Las aplicaciones de tu equipo.', traffic: 'Las aplicaciones que se enrutan a través de la VPN.', where: 'Linux x86_64 (RPM).', start: 'Consulta la disponibilidad del cliente firmado.', scope: 'El tráfico incluido depende de las rutas configuradas.' },
      browser: { name: 'Navegador', title: 'Una conexión dentro del navegador.', traffic: 'El tráfico del navegador donde utilizas la extensión.', where: 'En un navegador compatible.', start: 'Consulta la disponibilidad de los paquetes firmados.', scope: 'Las otras aplicaciones mantienen su conexión habitual.', action: 'Consultar disponibilidad' },
    },
    setup: {
      eyebrow: 'Para empezar', title: 'Antes de conectar tu ordenador.',
      description: 'El servicio y los clientes deben completar su validación.',
      step1: { title: 'Tu cuenta Astian', description: 'Utiliza tu cuenta para gestionar tus dispositivos cuando el servicio esté disponible.' },
      step2: { title: 'Cliente firmado', description: 'El objetivo de escritorio es Linux x86_64 (RPM). La descarga pública aún no está disponible.' },
      step3: { title: 'Ubicación validada', description: 'Consulta los servidores disponibles en tu cuenta. Una ubicación anunciada no garantiza su disponibilidad.' },
    },
    help: {
      eyebrow: 'Ayuda para conectar', title: '¿Necesitas una mano?', description: 'Indica tu sistema y versión al contactar con soporte.', questions: 'Consultar las preguntas frecuentes',
      contactTitle: 'Contactar con Astian', contactDescription: 'Dudas sobre tu cuenta o el servicio.',
      issueTitle: 'Informar de un problema', issueDescription: 'Consulta los problemas del proyecto o abre un reporte en GitHub.',
    },
    faq: {
      eyebrow: 'Antes de conectar', title: 'Preguntas frecuentes.', description: 'Sobre la VPN, la extensión y su disponibilidad.', contact: 'Habla con nosotros',
      vpn: { question: '¿Qué hace una VPN?', answer: 'Crea un túnel cifrado entre tu dispositivo y un servidor. Solo cubre el tráfico enrutado por ese túnel; no sustituye HTTPS ni la seguridad de tus cuentas.' },
      browser: { question: '¿La extensión y la app cubren lo mismo?', answer: 'No. La extensión cubre el navegador. El escritorio utiliza WireGuard para el tráfico definido por sus rutas.' },
      devices: { question: '¿Qué sistemas son compatibles?', answer: 'El objetivo de escritorio es Linux x86_64 (RPM). La descarga pública y los paquetes de las tiendas siguen pendientes de validación.' },
      source: { question: '¿Puedo revisar el código?', answer: 'Sí. Los repositorios públicos de MidoriVPN están en GitHub.' },
      start: { question: '¿Cómo empiezo?', answer: 'Consulta primero la disponibilidad y las condiciones. No se ofrece una descarga pública hasta completar la validación.' },
    },
  },
  en: {
    pricingNav: 'Availability',
    pricingTitle: 'Before choosing a plan',
    featureCards: {
      noLogs: { title: 'Documented privacy', desc: 'Check privacy policy status and the data required to provide the service.' },
    },
    trustCards: {
      zeroLog: { title: 'Documented privacy', desc: 'Review Astian’s published privacy policy. We do not claim a complete absence of logs.' },
      gdpr: { title: 'Service conditions', desc: 'Review terms and privacy policy status before using the service.' },
    },
    heroEyebrow: 'MidoriVPN by Astian',
    newHeroTitle: 'MidoriVPN,',
    newHeroAccent: 'open-source VPN.',
    newHeroDescription: 'A WireGuard-based VPN, with a desktop app and an independent browser connection.',
    skipContent: 'Skip to content',
    downloadApp: 'Check availability',
    extensionCaptureAlt: 'MidoriVPN extension interface with the connection switched off.',
    extensionCaptureCaption: 'Extension preview. This is not an active connection.',
    principleSource: 'Code you can inspect',
    principleProtocol: 'WireGuard protocol',
    principleDevices: 'Your devices',
    principleSourceDetail: 'The project is on GitHub.',
    principleProtocolDetail: 'The desktop app uses WireGuard.',
    principleDevicesDetail: 'Manage them with your Astian account.',
    scrollExplore: 'How MidoriVPN works',
    pauseMotion: 'Pause animations',
    resumeMotion: 'Enable animations',
    activityPreview: 'Illustrative activity preview',
    newFeaturesTitle: 'What you can do with MidoriVPN',
    newFeaturesDescription: 'Explore the project’s features. Availability depends on deployment validation.',
    newTrustTitle: 'See how it works.',
    newTrustDescription: 'MidoriVPN’s source code is on GitHub. Inspect its implementation and suggest changes.',
    inspectCode: 'View the code on GitHub',
    readPrivacy: 'Read Astian’s privacy policy',
    yourDevices: 'MidoriVPN Desktop',
    operatingSystem: 'Operating system',
    newCtaTitle: 'Check MidoriVPN’s release status.',
    newCtaDescription: 'Review client availability and service conditions before using the service.',
    signInAstian: 'Sign in with Astian',
    everyday: {
      eyebrow: 'When to use it', title: 'At home or while you’re away.',
      description: 'Choose a situation to learn what each connection covers.', choose: 'Explore ways to use MidoriVPN',
      wifi: { label: 'Shared Wi-Fi', summary: 'From a café or an airport.', title: 'When you use someone else’s network', description: 'The desktop app encrypts traffic routed through the VPN. Using HTTPS and protecting your accounts still matters.' },
      travel: { label: 'While traveling', summary: 'Locations available in your account.', title: 'Manage your connection away from home', description: 'Once the service is available, choose a validated location and manage the connection from your account.' },
      devices: { label: 'Your devices', summary: 'Desktop and browser.', title: 'Two independent connections', description: 'Desktop connects apps according to their routes. The extension only covers the browser.' },
    },
    connection: {
      eyebrow: 'Two ways to use the VPN', title: 'Choose which traffic to connect.',
      description: 'The desktop app and browser extension have independent connections.',
      choose: 'See what each option covers', traffic: 'What it connects', where: 'Where to use it', start: 'Getting started', scope: 'Connection scope', browserLabel: 'Browser', appsLabel: 'Other apps', included: 'Included', outside: 'Outside its scope',
      desktop: { name: 'Desktop', title: 'Your computer’s apps.', traffic: 'Apps routed through the VPN.', where: 'Linux x86_64 (RPM).', start: 'Check signed client availability.', scope: 'Traffic coverage depends on the configured routes.' },
      browser: { name: 'Browser', title: 'A connection inside your browser.', traffic: 'Traffic from the browser running the extension.', where: 'In a supported browser.', start: 'Check signed package availability.', scope: 'Other apps keep their usual connection.', action: 'Check availability' },
    },
    setup: {
      eyebrow: 'Getting started', title: 'Before connecting your computer.',
      description: 'The service and clients must complete validation.',
      step1: { title: 'Your Astian account', description: 'Use your account to manage devices once the service is available.' },
      step2: { title: 'Signed client', description: 'The desktop target is Linux x86_64 (RPM). Public downloads are not yet available.' },
      step3: { title: 'Validated location', description: 'Check available servers in your account. An advertised location does not guarantee availability.' },
    },
    help: {
      eyebrow: 'Connection help', title: 'Need a hand?', description: 'Include your system and version when contacting support.', questions: 'Read frequently asked questions',
      contactTitle: 'Contact Astian', contactDescription: 'Questions about your account or the service.',
      issueTitle: 'Report a problem', issueDescription: 'Browse project issues or open a report on GitHub.',
    },
    faq: {
      eyebrow: 'Before connecting', title: 'Frequently asked questions.', description: 'About the VPN, extension and availability.', contact: 'Talk to us',
      vpn: { question: 'What does a VPN do?', answer: 'It creates an encrypted tunnel between your device and a server. It only covers traffic routed through that tunnel and does not replace HTTPS or account security.' },
      browser: { question: 'Do the extension and desktop app cover the same traffic?', answer: 'No. The extension covers the browser. Desktop uses WireGuard for traffic defined by its routes.' },
      devices: { question: 'Which systems are supported?', answer: 'The desktop target is Linux x86_64 (RPM). Public downloads and store packages are pending validation.' },
      source: { question: 'Can I inspect the source?', answer: 'Yes. MidoriVPN’s public repositories are on GitHub.' },
      start: { question: 'How do I get started?', answer: 'Review availability and conditions first. Public downloads are not offered until validation is complete.' },
    },
  },
}

export function publicLandingText(language: 'es' | 'en', path: string): string | undefined {
  const value = path.replace(/^landing\./, '').split('.').reduce<TranslationValue | undefined>(
    (tree, key) => tree && typeof tree !== 'string' ? tree[key] : undefined,
    landingMessages[language],
  )
  return typeof value === 'string' ? value : undefined
}

export function useLandingLocale() {
  const app = useLocale()
  return {
    ...app,
    t(path: string, params?: Record<string, string | number>) {
      return publicLandingText(app.locale.value === 'en' ? 'en' : 'es', path) ?? app.t(path, params)
    },
  }
}
