
import { useContext } from "react";
import { PreferencesContext } from "../App";




export  default function MainContent () {

          const {userName, theme, updateUserName}=useContext(PreferencesContext);

return(
<>
<main className={theme}>
<h1>Welcome {userName}!!!</h1>

<p>This is a page to render the day and night mode</p>

<h2>You can change your name here:</h2>
<input onChange={updateUserName} type="text" placeholder="Write your name" />        

</main>

</>

)


}