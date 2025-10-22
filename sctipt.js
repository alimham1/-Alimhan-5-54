document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('birthDate');
  const btn = document.getElementById('calcBtn');
  const result = document.getElementById('result');

  btn.addEventListener('click', () => {
 
    result.innerHTML = '';

    try {
      const value = input.value;
      if (!value) {
        showError('Пожалуйста, выберите дату рождения.');
        return;
      }

      const birthDate = new Date(value + 'T00:00:00'); 
      if (isNaN(birthDate.getTime())) {
        showError('Неверный формат даты. Выберите дату через поле.');
        return;
      }

      const now = new Date();
      if (birthDate > now) {
        showError('Дата в будущем — введите дату в прошлом.');
        return;
      }

      const diffMs = now - birthDate;

      let years = now.getFullYear() - birthDate.getFullYear();
      const birthAnniv = new Date(birthDate);
      birthAnniv.setFullYear(birthDate.getFullYear() + years);
      if (birthAnniv > now) years -= 1;

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor(diffMs / (1000 * 60 * 60));

      const cards = [
        { title: 'Возраст в годах', value: years },
        { title: 'Возраст в днях', value: days.toLocaleString() },
        { title: 'Возраст в часах', value: hours.toLocaleString() }
      ];

      cards.forEach((c, i) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `<h3>${c.title}</h3><p>${c.value}</p>`;
        result.appendChild(div);
 
        setTimeout(() => div.classList.add('show'), 50 + i * 80);
      });

    } catch (err) {
      console.error(err);
      showError('Произошла ошибка — см. консоль разработчика.');
    }
  });

  function showError(text) {
    const el = document.createElement('div');
    el.className = 'error';
    el.textContent = text;
    result.appendChild(el);
  }
});
