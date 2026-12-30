import CatalogPage from "../components/CatalogPage";

function Women() {
  return (
    <CatalogPage
      title="Women's Shoes"
      description="Engineered for comfort, versatility, and motion from the studio to the road."
      lockedGender="Women"
      showGenderFilter={false}
    />
  );
}

export default Women;
