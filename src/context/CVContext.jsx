import React, {Usestate, useMemo, useRef} from "react";
import React, {UseReducer, createContext} from "react";
const info = {
    personalInfo: {
    fullName: '',
    Email: '',
    Phone: '',
    Position: ''
},
experience: [
    {id: 1, compani:'Gift',role:'Бухгалтер', } 
], 
theme: 'classic'
}
return (
    div style={{
        backgroundColor: isActive ? 'black' : 'blue';
        color:'white'
    }}>
    </div>
);
const initialState = {count: 0};
function reducer(state, action) {
    switch(action.type) {
        case 'UPDATE_PERSONAL':
            return {
                ...state,
                personalInfo: {
                    ...state.personalInfo,
                    ...action.payload
                }
            };
        case 'ADD_EXPERIENCE':
            return {
                ...state,
                experiance: {
                    ...state.experiance,
                    ...action.payload
                }
            };
        case 'UPDATE_EXPERIENCE':
            return {
                ...state,
                experiance: {
                    ...state.experiance,
                    ...action.payload,
                }
            };
        case 'SET_THEME':
            return {
                ...state,
                theme: {
                    ...state.theme,
                    ...action.payload
                }
            };
    }
}
export const CVContext = createContext();
export function CVProvider({children}) {
    const [state, dispath] = useReducer (profileReducer, initialState);

    return (
        <CVContext.Provider value={{state, dispath}}>
            {children}
        </CVContext.Provider>
    )
}


    

