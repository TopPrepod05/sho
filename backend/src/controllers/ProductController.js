import multer from 'multer';
import Product from '../models/Product.js';
import ProductDto from '../dto/ProductDto.js';

export default class ProductController {
  constructor() {
    const storage = multer.diskStorage({
      destination: 'assets/images',
      filename(req, file, callback) {
        callback(null, `${Date.now()}-${file.originalname}`);
      }
    });

    this.upload = multer({ storage });

    this.create = this.create.bind(this);
    this.getAll = this.getAll.bind(this);
    this.getOne = this.getOne.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
  }

  async create(req, res) {
    try {
      const productDto = ProductDto.fromRequest(req.body, req.file);
      const product = await Product.create(productDto.toObject());

      res.status(201).json(new ProductDto(product));
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const products = await Product.find();

      res.json(products.map((product) => new ProductDto(product)));
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getOne(req, res) {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.json(new ProductDto(product));
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async update(req, res) {
    try {
      const productDto = ProductDto.fromRequest(req.body, req.file);
      const product = await Product.findByIdAndUpdate(req.params.id, productDto.toObject(), {
        new: true
      });

      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.json(new ProductDto(product));
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async delete(req, res) {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);

      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.json({ message: 'Product deleted' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}
