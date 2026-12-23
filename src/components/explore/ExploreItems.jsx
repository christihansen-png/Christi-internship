import { useState, useEffect } from "react";
import axios from "axios";
import NFTCard from "../UI/NFTCard.jsx";
import NFTCardSkeleton from '../UI/NFTCardSkeleton.jsx';


const ExploreItems = () => {

  const [exploreItems, setExploreItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(8);
  const [filter, setFilter] = useState("")
  

useEffect(() => {
  async function fetchExploreItems() {
      const response = await axios.get(`https://us-central1-nft-cloud-functions.cloudfunctions.net/explore?filter=${filter}`);
      setExploreItems(response.data);
      setLoading(false);
}
fetchExploreItems()
}, [filter])

  return (
    <>
      <div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} id="filter-items" defaultValue="">
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {loading ? new Array(8).fill(0).map((_, index) => (
      <div key={index} className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12" style={{ display: "block"}}>
        <NFTCardSkeleton />
      </div> 
      )) : exploreItems.slice(0, visibleCount).map((exploreItem) => (
        <div
          key={exploreItem.id}
          className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
          style={{ display: "block", backgroundSize: "cover" }}
        >
          <NFTCard item={exploreItem} />
        </div>
      ))}
      <div className="col-md-12 text-center">
        <button onClick={() => setVisibleCount(visibleCount + 4)} id="loadmore" className="btn-main lead">
          Load more
        </button>
        </div>
    </>
  );
};

export default ExploreItems;
