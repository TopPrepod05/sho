import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import ProductController from './controllers/ProductController.js';
import UserController from './controllers/UserController.js';

const app = express();
const productController = new ProductController();
const userController = new UserController();

mongoose.connect('mongodb://127.0.0.1:27017/shop');

app.use(cors());
app.use(express.json());
app.use('/images', express.static('assets/images'));

app.get('/', (req, res) => res.json({ message: 'Server is working' }));

app.post('/api/products', productController.upload.single('image'), productController.create);
app.get('/api/products', productController.getAll);
app.get('/api/products/:id', productController.getOne);
app.put('/api/products/:id', productController.upload.single('image'), productController.update);
app.delete('/api/products/:id', productController.delete);

app.post('/api/users', userController.create);
app.get('/api/users', userController.getAll);
app.get('/api/users/:id', userController.getOne);
app.post('/api/users/:id/cart', userController.addToCart);
app.delete('/api/users/:id/cart', userController.removeFromCart);
app.delete('/api/users/:id/cart/clear', userController.clearCart);

app.listen(5000);
