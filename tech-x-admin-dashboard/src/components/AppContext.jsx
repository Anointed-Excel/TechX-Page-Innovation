import { createContext } from "react";

export const AppContext = createContext()

const ContextProvider = ({children}) => {
    const baseUrl = 'https://api.techx-app.com';
    return(
        <AppContext.Provider value={baseUrl}>
            {children}
        </AppContext.Provider>
    )
};
export default ContextProvider;