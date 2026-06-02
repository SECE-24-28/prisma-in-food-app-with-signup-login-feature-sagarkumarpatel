import "./globals.css";
import SearchFoodItem from "./component/search";
import Filter from "./component/filter";
import Sort from "./component/sort";
export default function MainPage(){
  return(
    <>
          <SearchFoodItem/>
          <Filter/>
          <Sort/>
    </>
  )
}