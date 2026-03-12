import { useState, createContext } from 'react'
import Navbar from './Components/Navbar';
import MainContent from './Components/MainContent';
 
import './App.css'


export const PreferencesContext = createContext();

function App() {

  const [theme, setTheme] = useState("dark");
  const [userName, setUserName] = useState("");

function toggleTheme(){

setTheme(prevTheme => prevTheme === "light"? "dark": "light")

}

function updateUserName(e){
 
setUserName(e.target.value);

}


  return (
    <>
     <PreferencesContext.Provider value={{ theme, userName,  toggleTheme, updateUserName }}>


            <Navbar />
      <main className={theme} >
           <MainContent /> 
      </main>
          
         </PreferencesContext.Provider>
    </>
  )
}

export default App
