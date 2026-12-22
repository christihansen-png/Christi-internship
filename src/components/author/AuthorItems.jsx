import NFTCard from "../UI/NFTCard.jsx";
import NFTCardSkeleton from '../UI/NFTCardSkeleton.jsx';

const AuthorItems = ({ author, loading }) => {

  return (
    <div className="de_tab_content">
      <div className="tab-1">
        <div className="row">
          {loading ? new Array(8).fill(0).map((_, index) => (
      <div key={index} className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12" style={{ display: "block"}}>
        <NFTCardSkeleton />
      </div> 
      )) : author.nftCollection.map((item) => (
            <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={item.id}>
             <NFTCard item={{ ...item, authorImage: author.authorImage, authorId: author.authorId }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;
