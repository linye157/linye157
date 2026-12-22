(() => {
  const panel = document.querySelector('#records')
  const filter = document.querySelector('#filter')
  const search = document.querySelector('#find')
  const empty = document.querySelector('#empty')
  const groups = Array.from(panel.querySelectorAll('.contribution'), group => ({
    group,
    project: group.querySelector('.project-info').textContent.toLowerCase(),
    rows: Array.from(group.querySelectorAll('li'))
  }))

  function refresh() {
    const query = search.value.trim().toLowerCase()
    let repos = 0, prs = 0, own = 0
    for (const {group, project, rows} of groups) {
      let matches = 0
      for (const row of rows) {
        const status = filter.value
        const accepted = status === 'all' || status === row.dataset.status ||
          (status === 'adopted' && row.hasAttribute('data-adopted'))
        row.hidden = !accepted || !(project.includes(query) || row.textContent.toLowerCase().includes(query))
        if (!row.hidden) matches++
      }
      group.hidden = matches === 0
      if (!matches) continue
      if (group.classList.contains('personal')) own++
      else {
        repos++
        prs += matches
      }
    }
    empty.hidden = Boolean(prs || own)
    const counts = [prs && (repos + ' 个仓库 · ' + prs + ' 条 PR'), own && (own + ' 个个人项目')]
    document.querySelector('#total').textContent = counts.filter(Boolean).join(' · ') || '0 条记录'
    panel.scrollTop = 0
  }

  search.addEventListener('input', refresh)
  filter.addEventListener('change', refresh)
  empty.querySelector('button').addEventListener('click', () => {
    filter.value = 'all'
    search.value = ''
    refresh()
    search.focus()
  })
  document.querySelector('.oss-tools').hidden = false
  refresh()
})()
