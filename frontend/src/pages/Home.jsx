import Slider from '../components/Slider';
import Banner from '../components/Banner';
import NewArrivals from '../components/NewArrivals';
import Deal from '../components/Deal';
import BestSellers from '../components/BestSellers';
import Benefit from '../components/Benefit';
import Newsletter from '../components/Newsletter';

const Home = ({ updateCart }) => {
  
  return (
    <>
      <Slider />
      <Banner />
      <NewArrivals />
      <Deal updateCart={updateCart} /> {}
      <BestSellers />
      <Benefit />
      <Newsletter />
   </>
  );
};

export default Home;
