
const ProductDynamic = ({ params, searchParams }) => {
  console.log(params.productId, 'test id', searchParams.category);
  return (
    <div>
      test {params.productId} {searchParams.category}
    </div>
  );
};

export default ProductDynamic;