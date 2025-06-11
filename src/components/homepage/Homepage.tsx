import AllProductsSection from "./all products/Allproducts";
import FeaturedBrandsSection from "./brand cards/BrandCards";
import ProductShowcase from "./buy products/BuyProduct";
import Categories from "./categories/Categories";
import DealsByCategory from "./deals/Deals";
import NewArrivalsSection from "./newarrivals/Newarrivals";
import CategorySwiper from "./swiper/Swiper";


export default function HomePage() {


  return (
    <>
      <Categories />
      <NewArrivalsSection />
      <CategorySwiper />
      <AllProductsSection />
      <FeaturedBrandsSection />
      <DealsByCategory />
      <CategorySwiper/>
      <ProductShowcase/>
    </>
  )
}
