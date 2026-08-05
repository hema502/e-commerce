import "./Home.css";

import Banner from "./Banner/Banner";
import Categories from "./Banner/Categories/Categories";

import Product from "../../Product/Product";

import Deals from "../../Deals/Deals";

import About from "../../About";

import Contact from "../../Contact";

import Footer from "../../Deals/Footer/Footer";


function Home(){

return(

<div className="home">


<Banner/>


<Categories/>


<Product/>


<Deals/>


<About/>


<Contact/>


Footer


</div>

)

}


export default Home;