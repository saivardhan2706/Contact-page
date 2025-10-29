import style from './navigation.module.css';

function Navigation(){
  console.log(style);

    return(
       
    <nav className={`${style.navigation} container`}>
         <div className="logo">
        <img src="./public/logo.png" alt="" />
      </div>
      
        <ul>
          <li href="#">Home</li>
          <li href="#">About</li>
          <li href="#">Contact</li>


        </ul>
    
    </nav>
        
    );
}

export default Navigation