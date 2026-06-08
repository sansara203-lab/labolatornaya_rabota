import React, {createContext, useReducer} from "react";
import React, {}
export const CVContext = createContext();
export function CVProvider({children}) {
    const [state, dispath] = useReducre(profileReducer, initialState);

    return (
        <CVContext.Provider value={{state, dispath}}>
            {children}
        </CVContext.Provider>
    );
}