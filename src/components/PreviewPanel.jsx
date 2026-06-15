import React, { useContext, useState, useRef } from 'react';
import { ReactToPrint } from 'react-to-print';
import AppContext from '../context/AppContext';
import styles from './PreviewPanel.module.css';

const PreviewPanel = ({ children }) => {
  const state = useContext(AppContext);
  const { personalInfo } = state;

  const [theme, setTheme] = useState('classic');

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
  };

  const containerClass =
    theme === 'modern' ? styles.modernContainer : styles.classicContainer;

  const inlineStyles =
    theme === 'modern'

? { fontFamily: 'Arial', backgroundColor: '#f0f0f0', color: '#333' }
      : {};

  const hasExperience =
    personalInfo && personalInfo.experience && personalInfo.experience.length > 0;

  const previewRef = useRef(null);

  return (
    <>
      {/* Кнопка выбора темы */}
      <select value={theme} onChange={handleThemeChange}>
        <option value="classic">Classic</option>
        <option value="modern">Modern</option>
      </select>

      {/* Компонент печати */}
      <ReactToPrint
        trigger={() => (
          <button type="button">Распечатать резюме</button>
        )}
        content={() => previewRef.current}
      />

      <div ref={previewRef} className={containerClass} style={inlineStyles}>
        {children}
        {hasExperience && <p>Есть опыт работы</p>}
      </div>
      <div className="clickable-div">Кликни меня</div>
    </>
  );
};

export default PreviewPanel;