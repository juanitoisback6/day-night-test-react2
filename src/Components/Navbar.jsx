import { useContext } from "react";
import { PreferencesContext } from "../App";


export default function Navbar (){

          const {toggleTheme, theme}= useContext (PreferencesContext);
 
return(

          
<>
<nav className={theme}>
      <h1 className="h1nav">Day and Night Page</h1>
      <button onClick={toggleTheme}> <svg className={ theme === "light"? "dark": "light"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" ><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" /><path d="M17 4a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2" /><path d="M19 11h2m-1 -1v2" /></svg></button>    
</nav>
</>
          )
}