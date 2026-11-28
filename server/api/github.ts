import { defineCachedEventHandler } from 'nitropack/runtime'

// Definimos la interfaz del repositorio que esperamos recibir para evitar los 'any'
interface GithubRepo {
  owner: {
    login: string
  }
  description: string | null
  [key: string]: unknown
}

export default defineCachedEventHandler(async (event) => {
  try {
    const repos = await $fetch<GithubRepo[]>('https://api.github.com/users/juankio/starred?sort=created&per_page=50', {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'nuxt-portfolio-server'
      }
    })

    // Filtrar solo repositorios cuyo dueño es "juankio"
    const myProjects = repos.filter((repo) => repo.owner.login === 'juankio')

    // Los repos con descripción pública encabezan el listado: un repo sin
    // descripción nunca puede quedar como primera tarjeta destacada.
    const descriptionFirst = [...myProjects].sort(
      (a, b) => Number(b.description !== null) - Number(a.description !== null)
    )

    // Devolver los primeros 12 proyectos más recientes
    return descriptionFirst.slice(0, 12)
  } catch (error) {
    console.error('Error fetching github repos:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Error fetching GitHub repositories'
    })
  }
}, {
  maxAge: 60 * 5, // Caché reducida a 5 minutos (antes 2 horas) para ver actualizaciones más rápido
  name: 'github-starred-repos',
  getKey: () => 'juankio-repos'
})
