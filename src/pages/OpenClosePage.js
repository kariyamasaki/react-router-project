import React, { useState } from 'react';

const OpenClosePage = () => {
  // Инициализируем состояние с пустым URL
  const [url, setUrl] = useState('');

  // Функция для открытия страницы в новой вкладке
  const handleOpenPage = () => {
    if (url) {
      window.open(url, '_blank'); // Открываем URL в новой вкладке
    } else {
      alert('Введите URL!'); // Выводим предупреждение, если поле пустое
    }
  };

  // Функция для закрытия страницы (работает только для всплывающих окон)
  const handleClosePage = () => {
    window.close(); // Закрываем текущее окно
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Открыть/Закрыть страницу</h1>
      <input
        type="text"
        placeholder="Введите URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ marginRight: '10px', padding: '5px' }}
      />
      <button onClick={handleOpenPage}>Открыть страницу</button>
      <br />
      <button onClick={handleClosePage} style={{ marginTop: '20px' }}>
        Закрыть страницу
      </button>
    </div>
  );
};

export default OpenClosePage;