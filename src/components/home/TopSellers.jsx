import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import TopSellersSkeleton from "../UI/TopSellersSkeleton.jsx"

const TopSellers = () => {

  const [topSellers, setTopSellers] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTopSellers() {
      const response = await axios.get("https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers");
      console.log(response.data)
      setTopSellers(response.data);
      setLoading(false);
    }
    fetchTopSellers();
  }, []);

  return (
    <section id="section-popular" className="pb-5" data-aos="fade-up">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="col-md-12">
            <ol className="author_list">
              {loading ? (<TopSellersSkeleton />) :topSellers.map((topSeller) => (
                <li key={topSeller.id}>
                  <div className="author_list_pp">
                    <Link to={`/author/${topSeller.authorId}`}>
                      <img
                        className="lazy pp-author"
                        src={topSeller.authorImage}
                        alt=""
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>
                  <div className="author_list_info">
                    <Link to={`/author/${topSeller.authorId}`}>
                    <h4>{topSeller.authorName}</h4>
                    </Link>
                    <span>{topSeller.price} ETH</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
