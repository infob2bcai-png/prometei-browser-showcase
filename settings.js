(() => {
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
