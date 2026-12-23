import { useState, useEffect } from "react";
import { useKeenSlider } from "keen-slider/react";
import axios from "axios";
import NFTCard from "../UI/NFTCard.jsx";
import NFTCardSkeleton from "../UI/NFTCardSkeleton.jsx";


const NewItems = () => {
  const [loading, setLoading] = useState(true);
  const [newItems, setNewItems] = useState([]);

  const [sliderRef, instanceRef] = useKeenSlider({
  loop: true,
  slides: { perView: 4, spacing: 15 },
  breakpoints: {
  "(max-width: 1200px)": {
    slides: { perView: 3, spacing: 15 },
  }, "(max-width: 900px)": {
    slides: {perView: 2, spacing: 15 },
  }, "(max-width: 600px)": {
    slides: {perView: 1, }
  }
}
});

  useEffect(() => {
    async function fetchNewItems() {
      const response = await axios.get("https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems");
      console.log(response.data)
      setNewItems(response.data);
      setLoading(false);
    }
    fetchNewItems();
  }, []);

  useEffect(() => {
  instanceRef.current?.update();
}, [newItems, loading])

  return (
    <section id="section-items" className="no-bottom" data-aos="fade-up">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="slider-wrapper">
          <button className="arrow-btn__back" onClick={() => instanceRef.current?.prev()}> <i className="fa fa-angle-left"></i> </button>
         <div ref={sliderRef} className="keen-slider">{loading ? new Array(4).fill(0).map((_, index) => ( 
          <div className="keen-slider__slide" key={index}>
          <NFTCardSkeleton />
          </div>)) : newItems.map((newItem) => (
           <div className="keen-slider__slide" key={newItem.id}>
              <NFTCard item={newItem} />
            </div>
          ))}
          </div>
          <button className="arrow-btn__forward" onClick={() => instanceRef.current?.next()}> <i className="fa fa-angle-right"></i></button>
        </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;

