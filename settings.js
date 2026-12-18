(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const colorScheme = matchMedia('(prefers-color-scheme: dark)');
  let savedTheme;
  try { savedTheme = localStorage.getItem('prometei-browser-theme'); } catch {}

  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#1b1b1b' : '#f7f7f4';
  }

  applyTheme(root.dataset.theme || 'light');
  themeToggle.addEventListener('click', () => {
    savedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(savedTheme);
    try { localStorage.setItem('prometei-browser-theme', savedTheme); } catch {}
  });
  colorScheme.addEventListener('change', event => {
    if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light');
  });

  const demo = document.querySelector('[data-browser-demo]');
  const scenarios = demo.querySelectorAll('[data-scenario]');
  const scenes = demo.querySelectorAll('[data-scene]');
  for (const control of scenarios) {
    control.addEventListener('click', () => {
      for (const option of scenarios) option.setAttribute('aria-pressed', String(option === control));
      for (const scene of scenes) scene.hidden = scene.dataset.scene !== control.dataset.scenario;
    });
  }

  const form = document.querySelector('[data-settings]');
  const status = form.querySelector('[data-settings-status]');
  const russian = document.documentElement.lang === 'ru';
  const options = {
    context: ['selection', 'question_only'],
    sources: ['project_knowledge', 'provided_text'],
    permission: ['confirm_draft', 'reply_only']
  };

  function update() {
    for (const field of form.querySelectorAll('select')) {
      form.querySelector('[data-setting=' + field.name + ']').textContent = field.selectedOptions[0].textContent;
    }
  }

  form.addEventListener('change', update);
  form.querySelector('[data-export]').addEventListener('click', () => {
    const config = { type: 'prometei-consultant-sample', data: 'synthetic' };
    for (const [key, values] of Object.entries(options)) config[key] = values[Number(form.elements[key].value)];
    const file = new Blob([JSON.stringify(config, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'prometei-consultant-sample.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = russian ? 'Пример конфигурации подготовлен.' : 'The sample configuration is ready.';
  });
})();
