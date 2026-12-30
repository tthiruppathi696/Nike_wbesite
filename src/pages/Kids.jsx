import CatalogPage from "../components/CatalogPage";

function Kids() {
  return (
    <CatalogPage
      title="Kids' Shoes"
      description="Durable, easy-on footwear built for playground sprints and court play."
      lockedGender="Kids"
      showGenderFilter={false}
    />
  );
}

export default Kids;
