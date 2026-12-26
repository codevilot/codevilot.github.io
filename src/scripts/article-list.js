// Runs synchronously after the article markup, before the list becomes visible.
(() => {
  const html = document.documentElement
  const section = document.getElementById('articles')
  const rows = [...section.querySelectorAll('.row')]
  const filter = section.querySelector('select')
  const modes = section.querySelectorAll('[data-mode]')
  const pager = section.querySelector('.pager')
  const more = section.querySelector('.more')
  const ko = html.lang === 'ko'
  const size = 12
  let page = 1
  let matches = rows
  const infinite = () => html.dataset.articleView === 'infinite'
  const total = () => Math.max(1, Math.ceil(matches.length / size))

  function saveLocation(push = false) {
    const url = new URL(location.href)
    if (filter.value) url.searchParams.set('tag', filter.value)
    else url.searchParams.delete('tag')
    if (!infinite() && page > 1) url.searchParams.set('page', String(page))
    else url.searchParams.delete('page')
    const state = {...history.state, loadedPages: infinite() ? page : 1}
    if (push) {
      url.hash = 'articles'
      history.pushState(state, '', url)
    } else history.replaceState(state, '', url)
  }

  function pageButton(text, label, target) {
    const button = document.createElement('button')
    button.textContent = text
    button.setAttribute('aria-label', label)
    button.disabled = target < 1 || target > total()
    if (target === page) button.setAttribute('aria-current', 'page')
    button.onclick = () => {
      if (target === page) return
      page = target
      saveLocation(true)
      render()
      section.scrollIntoView()
      pager.querySelector('[aria-current]').focus({preventScroll:true})
    }
    pager.append(button)
  }

  function updateControls() {
    pager.hidden = infinite() || total() <= 1
    more.hidden = !infinite() || page >= total()
    pager.replaceChildren()
    if (pager.hidden) return
    pageButton('‹', ko ? '이전 페이지' : 'Previous page', page - 1)
    const start = Math.max(1, Math.min(page - 2, total() - 4))
    for (let n = start; n <= Math.min(start + 4, total()); n++) {
      pageButton(String(n), ko ? n + '페이지' : 'Page ' + n, n)
    }
    pageButton('›', ko ? '다음 페이지' : 'Next page', page + 1)
  }

  function render() {
    matches = rows.filter(row => !filter.value || row.dataset.tag === filter.value)
    page = Math.max(1, Math.min(total(), page))
    const visible = new Set(matches.slice(infinite() ? 0 : (page - 1) * size, page * size))
    for (const row of rows) row.hidden = !visible.has(row)
    for (const button of modes) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === html.dataset.articleView))
    }
    updateControls()
  }

  function restore() {
    const params = new URLSearchParams(location.search)
    filter.value = params.get('tag') || ''
    if (filter.selectedIndex < 0) filter.value = ''
    const requested = Number(params.get('page'))
    page = infinite() ? history.state?.loadedPages || 1 : 1
    if (Number.isSafeInteger(requested) && requested > 0) page = requested
    render()
  }

  function loadMore() {
    if (!infinite() || page >= total()) return
    const start = page * size
    page++
    for (const row of matches.slice(start, page * size)) row.hidden = false
    more.hidden = page >= total()
    saveLocation()
  }

  try {
    restore()
    function resetList() {
      const scrolled = section.getBoundingClientRect().top < 0
      page = 1
      render()
      saveLocation()
      if (scrolled) section.scrollIntoView()
    }
    filter.onchange = resetList
    for (const button of modes) {
      button.onclick = () => {
        if (button.dataset.mode === html.dataset.articleView) return
        html.dataset.articleView = button.dataset.mode
        try { localStorage.setItem('codevilot.articleView', button.dataset.mode) } catch {}
        resetList()
      }
    }
    more.onclick = loadMore
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) loadMore()
      }, {rootMargin:'0px 0px 240px'}).observe(more)
    }
    window.addEventListener('popstate', restore)
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return
      try {
        html.dataset.articleView = localStorage.getItem('codevilot.articleView') === 'infinite' ? 'infinite' : 'pages'
      } catch {}
      restore()
    })
  } finally {
    delete html.dataset.listPending
  }
})()
