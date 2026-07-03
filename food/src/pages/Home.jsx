import restaurants from "../data/restaurants";
import RestaurantCard from "../components/RestaurantCard";

function Home({
  search,
  ratingFilter,
  cuisine,
  cart,
  setCart,
}) {
  const filteredRestaurants = restaurants.filter(
    (restaurant) => {

      const searchMatch =
        restaurant.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        restaurant.location
          .toLowerCase()
          .includes(search.toLowerCase());

      const ratingMatch =
        ratingFilter
          ? restaurant.rating >= 4.5
          : true;

      const cuisineMatch =
        cuisine === "All"
          ? true
          : restaurant.cuisine === cuisine;

      return (
        searchMatch &&
        ratingMatch &&
        cuisineMatch
      );
    }
  );

  return (
    <div className="container">

      {filteredRestaurants.length === 0 ? (

        <div className="not-found">

          <h2>
            😔 No Restaurant Found
          </h2>

          <p>
            Try another Restaurant,
            Location or Cuisine.
          </p>

        </div>

      ) : (

        filteredRestaurants.map(
          (restaurant) => (

            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              cart={cart}
              setCart={setCart}
            />

          )
        )

      )}

    </div>
  );
}

export default Home;