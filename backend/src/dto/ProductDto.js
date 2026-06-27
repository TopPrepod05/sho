export default class ProductDto {
  constructor(product) {
    this.id = product.id || product._id;
    this.name = product.name;
    this.price = product.price;
    this.image = product.image;
    this.description = product.description;
  }

  static fromRequest(body, file) {
    return new ProductDto({
      _id: undefined,
      name: body.name,
      price: Number(body.price),
      image: file ? `/images/${file.filename}` : body.image,
      description: body.description
    });
  }

  toObject() {
    const product = {
      name: this.name,
      price: this.price,
      image: this.image,
      description: this.description
    };

    Object.keys(product).forEach((key) => {
      if (product[key] === undefined || Number.isNaN(product[key])) {
        delete product[key];
      }
    });

    return product;
  }
}
