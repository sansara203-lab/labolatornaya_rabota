import React, { useState, useMemo, useRef, useReducer, createContext } from 'react';

// Начальное состояние, соответствующее твоей структуре данных
const initialState = {
  personalInfo: {
    fullName: '',
    Email: '',
    Phone: '',
    Position: ''
  },
  experience: [
    { id: 1, company: 'Gift', role: 'Бухгалтер' } 
  ],
  theme: 'classic'
};

function reducer(state, action) {
  switch (action.type) {
    case 'UPDATE_PERSONAL':
      return {
        ...state,
        personalInfo: {
          ...state.personalInfo,
          ...action.payload
        }
      };
       case 'ADD_EXPERIENCE':
      // Добавляем новый элемент в массив
      return {
        ...state,
        experience: [
          ...state.experience,
          { id: Date.now(), ...action.payload }
        ]
      };

    case 'UPDATE_EXPERIENCE':
      const { id, ...updates } = action.payload;
      return {
        ...state,
        experience: state.experience.map(exp =>
          exp.id === id ? { ...exp, ...updates } : exp
        )
      };

    case 'SET_THEME':
      return {
        ...state,
        theme: action.payload
      };

    default:
      return state;
    }
}

export const CVContext = createContext();

export function CVProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <CVContext.Provider value={{ state, dispatch }}>
      {children}
    </CVContext.Provider>
  );
}

const PreviewPanel = () => {
  const { state, dispatch } = React.useContext(CVContext);
  const [isActive, setIsActive] = useState(false);
  const inputRef = useRef(null);

  
  const themeClass = useMemo(() => {
    return state.theme === 'modern' ? 'theme-modern' : 'theme-classic';
  }, [state.theme]);

  const toggleActive = () => setIsActive(!isActive);

  return (
    <div
      style={{
        backgroundColor: isActive ? 'black' : 'blue',
        color: 'white',
        padding: '20px'
      }}
      className={themeClass}
    >
      <h2>{state.personalInfo.fullName || 'Имя не указано'}</h2>
      <p>Тема: {state.theme}</p>
      <button onClick={toggleActive}>Переключить фон</button>
      <input ref={inputRef} type="text" placeholder="Пример input с useRef" />
      
      <ul>
        {state.experience.map(exp => (
          <li key={exp.id}>
            {exp.role} в {exp.company}
          </li>
        ))}
      </ul>
    </div>
  );
};