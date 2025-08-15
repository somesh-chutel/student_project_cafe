   import'./index.css';
   import { BiCurrentLocation } from "react-icons/bi";
   import { MdWifiCalling } from "react-icons/md";
   import { FaLink } from "react-icons/fa6";
   import { MdOutlineAccessTimeFilled } from "react-icons/md";
   import { MdOutlineMarkEmailUnread } from "react-icons/md";
   import { MdMoreTime } from "react-icons/md";
   import { MdMenuOpen } from "react-icons/md";
   import { ImLinkedin } from "react-icons/im";
   import { FaSquareGithub } from "react-icons/fa6";
   import myImg from  '../../assets/Black_Coffee.jpg';
   import Heroimg from '../../assets/Hero-Coffee-image2-removebg-preview.png';
    import Aboutimg from '../../assets/about-section-images-2.webp';
    import HotCoffeeimg from '../../assets/Hot_Coffee.jpg';
    import CapaauccinoCoffeeimg from '../../assets/Cappuccino.webp';
   import  COCOCoffeeimg from '../../assets/Coffee_CoCoa.jpg';
   import  ColdCoffeeimg from '../../assets/Cold_Coffee.avif';
   import  IceCarmelCoffeeimg from '../../assets/Ice_Caramel_Macchiato_Coffee.jpg';
   import  OrangeAmericanoCoffeeimg from '../../assets/Orange_Americano_Coffee.jpg';
   import LatteArtcanoCoffeeimg from '../../assets/latte_coffee_art.jpg';
   import Gallery2Coffeeimg from '../../assets/gallery2.jpg';
   import Gallery3Coffeeimg from '../../assets/gallery3.jpg';
   import Gallery4Coffeeimg from '../../assets/gallery4.webp';
   import Gallery5Coffeeimg from '../../assets/galler5.jpg';
    import Gallery6Coffeeimg from '../../assets/gallery6.jpg';

   // Header jsx styling 
   
   import { useEffect } from "react";

const Header = () => {

  const menuOpenButton = () => {
    document.body.classList.toggle("show-mobile-men");
  };

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector("header");
      if (window.scrollY > 80) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


    return(

  <>
            {/*------------------------------------------ Header/Navbar-section ------------------------------------*/}
       <header>
        <nav className="navbar section-content ">
         
         <a href="#" className="nav-logo">
         <h2 className="logo-text"> ☕ COFFΞΞ</h2>
         </a>

       <ul className="nav-menu" >


           <li className="nav-item">
              <a href="#" className="nav-link">Home</a>
           </li>

           <li className="nav-item">
              <a href="#about" className="nav-link">About</a>
           </li>
           <li className="nav-item">
              <a href="#menu" className="nav-link" > Menu</a>
           </li>
           <li className="nav-item">
              <a href="#gallery" className="nav-link" > Gallery</a>
           </li>
           <li className="nav-item">
              <a href="#contact" className="nav-link" > Contact</a>
           </li>
       </ul>
        <button id='menu-open-button' onClick={menuOpenButton} className='fas fa-bars'><MdMenuOpen /></button>

        </nav>
     </header>

         {/*---------------------------------------------------- Hero-section -------------------------------*/}
 
     <main>
       <section className='hero-section'>

      <div className='section-content'>

         <div className='hero-details'>

            <h2 className='Title'> 𝓑𝓮𝓼𝓽 𝓒𝓸𝓯𝓯𝓮𝓮</h2>
            <h3 className='subtitle'> Make your day great with our sprcial coffee!</h3>
            <p className='description'> Welcome to our coffee paradise , where every bean tells a story and every cup sparks joy . </p>
            <br/>
            <div className='buttons'>
               <a href='#' className='button-order-now'> Order Now</a>
               
               <a id='' className='button-contact-us'> Contact Us</a>
            </div>
         </div>
         <div className='hero-image-wrapper'>
            <img src={Heroimg} className='hero-image' alt='Hero'></img>
         </div>
      </div>

       </section>

     </main>

           {/*-------------------------------------------- About-Section---------------------------------------- */}

           <section className='About-section' id='about'>
             <div className="Aboutsection-content">
               
               <div className="about-image-wrapper">
               
               <img src={Aboutimg}  alt="About" className="about-image" />

               </div>
                <div className="about-details">

                  <h1 className="section-title">𝒜𝒷ℴ𝓊𝓉 𝒰𝓈</h1>
                  <p className="text">
                    ☕ Welcome to Best Coffee – Where Every Sip Tells a Story!
                     <br/>
    🌱 Freshly Roasted Beans
     We use 100% organic, handpicked coffee beans, roasted in small batches to bring out the richest flavors in every cup.
<br/>
        🌍 Ethically Sourced
         Our beans are sourced directly from sustainable farms around the world, supporting farmers and the planet.
<br/>
        👨‍🍳 Crafted by Experts
        Each blend is created by skilled coffee artisans who are passionate about brewing perfection.
<br/>
         ❤️ For Coffee Lovers, By Coffee Lovers
           We believe coffee is more than a drink – it’s an emotion. Whether you're a morning energizer or a midnight thinker, we’ve got a brew just for you.
                  </p>
                </div>

             </div>

           </section>


           {/*------------------------------------------------ Menu-Section------------------------------ */}

           <section className="menu-section" id='menu'>
            <h2 className='section-title'>Our Menu </h2>

            <div className="section-content">
               <ul className="menu-list">
                  <li className="menu-item">
                     <img src={HotCoffeeimg} alt="Hot Coffee" className="menu-image"></img>
                     <h2 className="name">Hot Coffee – A Hug in a Mug ☕🔥</h2>
                     <p> Each sip delivers a rich aroma, bold flavor, and smooth texture that awakens your senses and energizes your day.</p>
                  </li>

                   <li className="menu-item">
                     <img src={myImg} alt="Black Coffee" className="menu-image"></img>
                     <h2 className="name">Black Coffee – Pure, Bold, and Awakening ☕🖤 </h2>
                     <p> Made from freshly ground beans and brewed without milk or sugar </p>
                  </li>
                   <li className="menu-item">
                     <img src={CapaauccinoCoffeeimg} alt="Cappuccino" className="menu-image"></img>
                     <h2 className="name">Cappuccino – Bold, Creamy, Timeless ☕✨  </h2>
                     <p>A classic Italian favorite, the cappuccino is a harmonious blend of rich espresso, steamed milk, and a velvety layer of microfoam. </p>
                  </li>
                   <li className="menu-item">
                     <img src={COCOCoffeeimg}  alt="Coffee_CoCoa" className="menu-image"></img>
                     <h2 className="name"> Cocoa Coffee – Where Chocolate Meets Caffeine 🍫☕</h2>
                     <p> Cocoa Coffee blends the deep, aromatic richness of freshly brewed coffee</p>
                  </li>
                   <li className="menu-item">
                     <img src={ColdCoffeeimg} alt="Cold Coffee" className="menu-image"></img>
                     <h2 className="name">Cold Coffee – Chill in Every Sip ❄️☕</h2>
                     <p>Cool, creamy, and irresistibly smooth — cold coffee is the ultimate refreshment for coffee lovers.</p>
                  </li>
                   
                   <li className="menu-item">
                     <img src={IceCarmelCoffeeimg} alt="Ice Caramel Macchiato Coffee" className="menu-image"></img>
                     <h2 className="name">Iced Caramel Macchiato – Sweet, Smooth, and Refreshingly Bold ☕❄️🍯</h2>
                     <p>Indulge in the perfect blend of smooth espresso, creamy milk, and rich caramel drizzle — served over ice for a refreshingly bold experience..</p>
                  </li>
                  <li className="menu-item">
                     <img src={OrangeAmericanoCoffeeimg} alt="Orange Americano Coffee" className="menu-image"></img>
                     <h2 className="name">Orange Americano Coffee – A Zesty Twist on a Classic ☕🍊</h2>
                     <p>Discover the bold intensity of a traditional Americano perfectly balanced with the vibrant zest of fresh orange.  </p>
                  </li>
                   <li className="menu-item">
                     <img src={LatteArtcanoCoffeeimg} alt="Latte Art Coffee" className="menu-image"></img>
                     <h2 className="name">Latte Art Coffee – Where Taste Meets Creativity ☕🎨</h2>
                     <p>Indulge in the beauty and flavor of Latte Art Coffee — a perfect blend of rich espresso and velvety steamed milk, crowned with stunning designs crafted by skilled baristas.</p>
                  </li>
               </ul>
            </div>
           </section>
   {/* --------------------------------------------------------Gallery Section ------------------------------------*/}

           <section className=" gallery-section" id='gallery'>

           <h2 className="section-title">Gallery </h2>
                       <div className="section-content">
                        <ul className="gallery-list">

                           <li className="gallery-items">
                            <img src={LatteArtcanoCoffeeimg} alt="Gallery-image" className="gallery-image" />
                           </li>


                           <li className="gallery-items">
                            <img src={Gallery2Coffeeimg} alt="Gallery-image" className="gallery-image" />
                           </li>

                           <li className="gallery-items">
                            <img src={Gallery3Coffeeimg} alt="Gallery-image" className="gallery-image" />
                           </li>

                           <li className="gallery-items">
                            <img src={Gallery4Coffeeimg} alt="Gallery-image" className="gallery-image" />
                           </li>

                           <li className="gallery-items">
                            <img src={Gallery5Coffeeimg} alt="Gallery-image" className="gallery-image" />
                           </li>

                           <li className="gallery-items">
                            <img src={Gallery6Coffeeimg} alt="Gallery-image" className="gallery-image" />
                           </li>
                        </ul>
                       </div>
                  </section>

{/* ---------------------------------------------------------Contact Us ---------------------------------------------- */}
                  <section className='contact-Section'id='contact'>
        <h2 className='section-title'> Contact Us </h2>
        <div className="section-content">

         <ul className="contact-info-list">

            <li className="contact-info">
               <BiCurrentLocation />
               <p> Dipti signal sanjay nagar , Nagpur  </p>
            </li>

            
            <li className="contact-info">
               <MdOutlineMarkEmailUnread />
               <p>mittalverma1234@gmail.com</p>
            </li>

            
            <li className="contact-info">
               <MdWifiCalling />
               <p>  (+91) 8600810044 </p>
            </li>

            
            <li className="contact-info">
               <MdOutlineAccessTimeFilled />
               <p>  Monday - Friday . 9:00 AM - 5:00 PM </p>
            </li>

            
            <li className="contact-info">
             <MdMoreTime />
               <p>  Sunday - Closed  </p>
            </li>

            
            <li className="contact-info">
               <FaLink />
               <p>  My Details : 
               <a  href='https://mittal-portfolio-sable.vercel.app/' target='_blank'> Click Here : </a> </p>
            </li>
         </ul>
<form 
  className='contact-form'
  onSubmit={(e) => {
    e.preventDefault();
    window.location.href = "/thankyou";
  }}
>

 
        <h3 style={{ textAlign: "center", fontFamily: "Playfair Display", color: "#ff5722", marginBottom: "20px" }}>
  ☕ 𝓑𝓻𝓮𝔀 𝓨𝓸𝓾𝓻 𝓜𝓮𝓼𝓼𝓪𝓰𝓮 𝓗𝓮𝓻𝓮
</h3>


         <label htmlFor='Name'> 👤 Name : </label> <br/>
         <input type='text' name='name' id='Name' placeholder='Enter your name' className='form-input' required></input>
         <br/><br/>

         
         <label  htmlFor='Email'> 📩 E-mail : </label>
         <br/>
         <input type='email' name=' email' id='Email' placeholder='Enter your Email' className='form-input' required></input>
         <br/><br/>

         
         <label  htmlFor='Message'> 💬 Your Message : </label> <br/>
         <textarea name='name' id='Message' placeholder='Enter your Message' className='form-input' required></textarea>
         <br/><br/>

        <button  type='submit'  className='submit-button'> Submit </button>

         </form>
        </div>

                     
     </section>

     {/* ------------------------------------------------------Footer----------------------------------------------------------------- */}

     <footer className='footer-section'>
<div className="section-content">
 <p className="copyright-text"> <marquee>  𝓒𝓸𝓯𝓯𝓮𝓮 𝓢𝓱𝓸𝓹 @ 𝟚𝟘𝟚𝟝 :   © Coffee Shop – Brewing moments, one cup at a time. Made with ❤️ in Nagpur. </marquee> </p>   

     <div className="social-link-list" >
      
      <a href='https://www.linkedin.com/in/mittal-verma-058b21282' className='social-link' target='_Blank' style={{display:"flex",flexDirection:"row"}}> <p style={{marginRight:"10px"}}>LinkedIn : </p>
         <ImLinkedin style={{fontSize:"30px"}}/>
      </a>

      <a href='https://github.com/Mari-v49/' className='social-link' style={{display:"flex" ,flexDirection:"row"}} target='_Blank'>  <p style={{marginRight:"10px"}}> GitHub : </p> 
       <FaSquareGithub style={{fontSize:"30px"}}/>
      </a>
      
      <p> </p>

     </div>
</div>

     </footer>
</>

    )

  }

  export default Header;