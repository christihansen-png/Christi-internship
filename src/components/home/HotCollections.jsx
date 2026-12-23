import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import HotCollectionSkeleton from "../UI/HotCollectionSkeleton.jsx"


const HotCollections = () => {
  const [loading, setLoading] = useState(true)
  const [collections, setCollections] = useState([]);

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
},
});

useEffect(() => {
  async function fetchCollections() {
    const response = await axios.get("https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections");
    setCollections(response.data)
    setLoading(false);
  }
  fetchCollections();
}, []);

useEffect(() => {
  instanceRef.current?.update();
}, [collections, loading])

  return (
    <section id="section-collections" className="no-bottom" data-aos="fade-up">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="slider-wrapper">
          <button className="arrow-btn__back" onClick={() => instanceRef.current?.prev()}> <i className="fa fa-angle-left"></i> </button>
          <div ref={sliderRef} className="keen-slider">{loading ? (<HotCollectionSkeleton />) : 
          (collections.map((collection) => (
            <div className="keen-slider__slide" key={collection.id}>
              <div className="nft_coll">
                <div className="nft_wrap">
                  <Link to={`/item-details/${collection.nftId}`}>
                    <img src={collection.nftImage} className="lazy img-fluid" alt="" />
                  </Link>
                </div>
                <div className="nft_coll_pp">
                  <Link to={`/author/${collection.authorId}`}>
                    <img className="lazy pp-coll" src={collection.authorImage} alt="" />
                  </Link>
                  <i className="fa fa-check"></i>
                </div>
                <div className="nft_coll_info">
                  <Link to="/explore">
                    <h4>{collection.title}</h4>
                  </Link>
                  <span>ERC-{collection.code}</span>
                </div>
              </div>
            </div>
          )))}
          </div>
          <button className="arrow-btn__forward" onClick={() => instanceRef.current?.next()}> <i className="fa fa-angle-right"></i></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
