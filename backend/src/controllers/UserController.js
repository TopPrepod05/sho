import Product from '../models/Product.js';
import User from '../models/User.js';
import UserDto from '../dto/UserDto.js';

export default class UserController {
  constructor() {
    this.create = this.create.bind(this);
    this.getAll = this.getAll.bind(this);
    this.getOne = this.getOne.bind(this);
    this.addToCart = this.addToCart.bind(this);
    this.removeFromCart = this.removeFromCart.bind(this);
    this.clearCart = this.clearCart.bind(this);
  }

  async create(req, res) {
    try {
      const userDto = UserDto.fromRequest(req.body);
      const user = await User.create(userDto.toObject());

      res.status(201).json(new UserDto(user));
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const users = await User.find().populate('cart.product');

      res.json(users.map((user) => new UserDto(user)));
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getOne(req, res) {
    try {
      const user = await User.findById(req.params.id).populate('cart.product');

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json(new UserDto(user));
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async addToCart(req, res) {
    try {
      const { productId, quantity = 1 } = req.body;
      const user = await User.findById(req.params.id);
      const product = await Product.findById(productId);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      const cartItem = user.cart.find((item) => item.product.toString() === productId);

      if (cartItem) {
        cartItem.quantity += Number(quantity);
      } else {
        user.cart.push({ product: productId, quantity: Number(quantity) });
      }

      await user.save();
      await user.populate('cart.product');

      res.json(new UserDto(user));
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async removeFromCart(req, res) {
    try {
      const { productId } = req.body;
      const user = await User.findById(req.params.id);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      user.cart = user.cart.filter((item) => item.product.toString() !== productId);

      await user.save();
      await user.populate('cart.product');

      res.json(new UserDto(user));
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async clearCart(req, res) {
    try {
      const user = await User.findById(req.params.id);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      user.cart = [];
      await user.save();

      res.json(new UserDto(user));
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}
