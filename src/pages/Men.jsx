import CatalogPage from "../components/CatalogPage";

function Men() {
  return (
    <CatalogPage
      title="Men's Shoes"
      description="Performance running, court-ready basketball, and everyday street staples built for men."
      lockedGender="Men"
      showGenderFilter={false}
    />
  );
}

export default Men;
