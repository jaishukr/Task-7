fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {

    console.log("Product Titles:");
    products.forEach(product => console.log(product.title));

    console.log("\nPrices:");
    products.forEach(product => console.log(product.price));

    console.log("\nProducts costing more than ₹100:");
    let costlyProducts = products.filter(product => product.price > 100);
    costlyProducts.forEach(product =>
      console.log(product.title, "-", product.price)
    );

    console.log("\nTotal Products:", products.length);

    console.log("\nCategory Names:");
    let categories = [...new Set(products.map(product => product.category))];
    categories.forEach(category => console.log(category));

  })
  .catch(error => console.log("Error:", error));