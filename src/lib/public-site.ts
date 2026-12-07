import type { LocaleCode } from './locales'

type PublicCopy = { status: string; summary: string; unavailable: string; downloadDetail: string; privacyNotice: string; termsNotice: string }

// Existing Astian documents authorized by the operator for this launch.
// Link to their authoritative text; do not invent a policy or certification.
export const publicPolicyUrls = {
  privacy: 'https://astian.org/astian-privacy-policies/',
  terms: 'https://astian.org/terms-conditions/',
} as const

// Artifact availability is independent from approval of the linked policies.
export const publicSiteCopy: Record<LocaleCode, PublicCopy> = {
  en: {
    status: 'Pre-release', summary: 'Manage your VPN account and devices with MidoriVPN.',
    unavailable: 'MidoriVPN 2.0 is not yet available for public download.',
    downloadDetail: 'The desktop target is Linux x86_64 (RPM), with systemd-resolved managing DNS. Browser store packages and a signed desktop release will appear here after validation and approval.',
    privacyNotice: 'Read Astian’s published privacy policy, authorized for the MidoriVPN launch. The linked document explains data handling and how to contact Astian.',
    termsNotice: 'Read Astian’s published terms and conditions, authorized for the MidoriVPN launch, before using the service.',
  },
  es: {
    status: 'Versión preliminar', summary: 'Gestiona tu cuenta VPN y tus dispositivos con MidoriVPN.',
    unavailable: 'MidoriVPN 2.0 aún no está disponible para descarga pública.',
    downloadDetail: 'El cliente de escritorio está previsto para Linux x86_64 (RPM), con systemd-resolved gestionando DNS. Los paquetes de las tiendas y una versión de escritorio firmada aparecerán aquí tras su validación y aprobación.',
    privacyNotice: 'Consulta la política de privacidad publicada por Astian, autorizada para el lanzamiento de MidoriVPN. El documento enlazado explica el tratamiento de datos y cómo contactar con Astian.',
    termsNotice: 'Consulta los términos y condiciones publicados por Astian, autorizados para el lanzamiento de MidoriVPN, antes de utilizar el servicio.',
  },
  pt: {
    status: 'Versão preliminar', summary: 'Gira a sua conta VPN e os seus dispositivos com o MidoriVPN.',
    unavailable: 'O MidoriVPN 2.0 ainda não está disponível para transferência pública.',
    downloadDetail: 'O cliente de computador destina-se a Linux x86_64 (RPM), com DNS gerido pelo systemd-resolved. Os pacotes das lojas e a versão assinada estarão aqui após validação e aprovação.',
    privacyNotice: 'Consulte a política de privacidade publicada pela Astian, autorizada para o lançamento do MidoriVPN. O documento explica o tratamento de dados e como contactar a Astian.',
    termsNotice: 'Consulte os termos e condições publicados pela Astian, autorizados para o lançamento do MidoriVPN, antes de utilizar o serviço.',
  },
  de: {
    status: 'Vorabversion', summary: 'Verwalte dein VPN-Konto und deine Geräte mit MidoriVPN.',
    unavailable: 'MidoriVPN 2.0 steht noch nicht zum öffentlichen Download bereit.',
    downloadDetail: 'Der Desktop-Client ist für Linux x86_64 (RPM) mit DNS-Verwaltung durch systemd-resolved vorgesehen. Store-Pakete und eine signierte Desktop-Version werden nach Prüfung und Freigabe hier angeboten.',
    privacyNotice: 'Lesen Sie die veröffentlichte Datenschutzerklärung von Astian, die für den Start von MidoriVPN freigegeben wurde. Das Dokument erläutert die Datenverarbeitung und den Kontakt zu Astian.',
    termsNotice: 'Lesen Sie die veröffentlichten Bedingungen von Astian, die für den Start von MidoriVPN freigegeben wurden, bevor Sie den Dienst nutzen.',
  },
  fr: {
    status: 'Préversion', summary: 'Gérez votre compte VPN et vos appareils avec MidoriVPN.',
    unavailable: 'MidoriVPN 2.0 ne peut pas encore être téléchargé publiquement.',
    downloadDetail: 'Le client de bureau vise Linux x86_64 (RPM), avec DNS géré par systemd-resolved. Les paquets des boutiques et la version signée seront proposés ici après validation et approbation.',
    privacyNotice: 'Consultez la politique de confidentialité publiée par Astian, autorisée pour le lancement de MidoriVPN. Le document explique le traitement des données et les moyens de contacter Astian.',
    termsNotice: 'Consultez les conditions publiées par Astian, autorisées pour le lancement de MidoriVPN, avant d’utiliser le service.',
  },
  tr: {
    status: 'Ön sürüm', summary: 'MidoriVPN ile VPN hesabınızı ve cihazlarınızı yönetin.',
    unavailable: 'MidoriVPN 2.0 henüz herkese açık olarak indirilemiyor.',
    downloadDetail: 'Masaüstü istemcisi Linux x86_64 (RPM) ve DNS için systemd-resolved hedefler. Mağaza paketleri ve imzalı masaüstü sürümü doğrulama ve onay sonrasında burada sunulacak.',
    privacyNotice: 'MidoriVPN lansmanı için onaylanan Astian gizlilik politikasını okuyun. Bağlantıdaki belge veri işlemeyi ve Astian ile iletişimi açıklar.',
    termsNotice: 'Hizmeti kullanmadan önce MidoriVPN lansmanı için onaylanan, Astian tarafından yayımlanmış kullanım koşullarını okuyun.',
  },
  ru: {
    status: 'Предварительная версия', summary: 'Управляйте учётной записью VPN и устройствами с MidoriVPN.',
    unavailable: 'MidoriVPN 2.0 пока недоступен для публичной загрузки.',
    downloadDetail: 'Настольный клиент предназначен для Linux x86_64 (RPM) с DNS через systemd-resolved. Пакеты магазинов и подписанная версия появятся здесь после проверки и одобрения.',
    privacyNotice: 'Ознакомьтесь с опубликованной политикой конфиденциальности Astian, одобренной для запуска MidoriVPN. Документ описывает обработку данных и связь с Astian.',
    termsNotice: 'Перед использованием сервиса ознакомьтесь с опубликованными условиями Astian, одобренными для запуска MidoriVPN.',
  },
  uk: {
    status: 'Попередня версія', summary: 'Керуйте обліковим записом VPN і пристроями за допомогою MidoriVPN.',
    unavailable: 'MidoriVPN 2.0 ще недоступний для публічного завантаження.',
    downloadDetail: 'Настільний клієнт призначений для Linux x86_64 (RPM) із DNS через systemd-resolved. Пакети магазинів і підписана версія з’являться тут після перевірки та схвалення.',
    privacyNotice: 'Ознайомтеся з опублікованою політикою конфіденційності Astian, схваленою для запуску MidoriVPN. Документ пояснює обробку даних і способи зв’язку з Astian.',
    termsNotice: 'Перед використанням сервісу ознайомтеся з опублікованими умовами Astian, схваленими для запуску MidoriVPN.',
  },
  ca: {
    status: 'Versió preliminar', summary: 'Gestiona el teu compte VPN i els teus dispositius amb MidoriVPN.',
    unavailable: 'MidoriVPN 2.0 encara no està disponible per a descàrrega pública.',
    downloadDetail: 'El client d’escriptori està previst per a Linux x86_64 (RPM), amb DNS gestionat per systemd-resolved. Els paquets de les botigues i la versió signada apareixeran aquí després de validar-los i aprovar-los.',
    privacyNotice: 'Consulta la política de privadesa publicada per Astian, autoritzada per al llançament de MidoriVPN. El document explica el tractament de dades i com contactar amb Astian.',
    termsNotice: 'Consulta els termes i condicions publicats per Astian, autoritzats per al llançament de MidoriVPN, abans d’utilitzar el servei.',
  },
  gl: {
    status: 'Versión preliminar', summary: 'Xestiona a túa conta VPN e os teus dispositivos con MidoriVPN.',
    unavailable: 'MidoriVPN 2.0 aínda non está dispoñible para descarga pública.',
    downloadDetail: 'O cliente de escritorio está previsto para Linux x86_64 (RPM), con DNS xestionado por systemd-resolved. Os paquetes das tendas e a versión asinada aparecerán aquí tras a súa validación e aprobación.',
    privacyNotice: 'Consulta a política de privacidade publicada por Astian, autorizada para o lanzamento de MidoriVPN. O documento explica o tratamento de datos e como contactar con Astian.',
    termsNotice: 'Consulta os termos e condicións publicados por Astian, autorizados para o lanzamento de MidoriVPN, antes de utilizar o servizo.',
  },
}
