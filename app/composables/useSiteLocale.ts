import { localized, splitLocale } from '#shared/routes'

const texts = {
  en: {
    work: 'Work',
    studio: 'Studio',
    journal: 'Journal',
    contact: 'Contact',
    services: 'Services',
    team: 'Team',
    roles: { founder: 'Founder', designer: 'Designer', developer: 'Developer' },
    from: 'From',
    client: 'Client',
    year: 'Year',
    visit: 'Visit the site',
    selected: 'Selected work',
    allWork: 'All work',
    notFound: 'This page does not exist.',
    previewOver: 'The preview has ended.',
    failed: 'The content could not be loaded.',
    home: 'Back to home',
    preview: 'Viewing drafts',
    exit: 'Exit',
  },
  es: {
    work: 'Proyectos',
    studio: 'Estudio',
    journal: 'Diario',
    contact: 'Contacto',
    services: 'Servicios',
    team: 'Equipo',
    roles: { founder: 'Fundación', designer: 'Diseño', developer: 'Desarrollo' },
    from: 'Desde',
    client: 'Cliente',
    year: 'Año',
    visit: 'Ver el sitio',
    selected: 'Proyectos destacados',
    allWork: 'Todos los proyectos',
    notFound: 'Esta página no existe.',
    previewOver: 'La vista previa ha terminado.',
    failed: 'No se ha podido cargar el contenido.',
    home: 'Volver al inicio',
    preview: 'Viendo borradores',
    exit: 'Salir',
  },
}

/** The language of the current address, its texts, and its links. */
export function useSiteLocale() {
  const route = useRoute()
  const current = computed(() => splitLocale(route.path))
  const locale = computed(() => current.value.locale)
  const t = computed(() => texts[locale.value])
  const to = (path: string) => localized(path, locale.value)

  return { locale, segments: computed(() => current.value.segments), t, to }
}
