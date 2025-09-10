function App() {
  const name = "Nam";
  const age = 20;
  const greeting = `Xin chào, tôi tên là ${name}, năm nay ${age} tuổi.`;

  function printProductInfo(productName, price) {
    return `Sản phẩm: ${productName}
Giá: ${price} VNĐ`;
  }
  const productInfo = printProductInfo("Laptop", "15,000,000");

  const poem = `
Trăng lên đỉnh núi vàng,
Gió thổi rì rào hát.
Tình đời như giấc mộng,
Sáng rồi lại dần tan.
`;

  return (
    <div>
      <h1>Bài tập Template Literals</h1>
      <p>{greeting}</p>
      <pre>{productInfo}</pre>
      <pre>{poem}</pre>
    </div>
  );
}

export default App;
