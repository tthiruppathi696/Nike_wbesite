import CatalogPage from "../components/CatalogPage";

function Sale() {
  return (
    <CatalogPage
      title="Sale & Offers"
      description="Save on selected athletic footwear while stock lasts."
      saleOnly={true}
    />
  );
}

export default Sale;
