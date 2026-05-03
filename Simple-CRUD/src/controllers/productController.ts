import { Request, Response, NextFunction } from 'express';
import Product, { ProductInput } from '../models/Product';

export const index = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await Product.findAll();
    res.render('products/index', { products, title: 'Products' });
  } catch (error) {
    next(error);
  }
};

export const newProduct = (req: Request, res: Response) => {
  res.render('products/new', { title: 'New Product', product: {} as ProductInput });
};

export const show = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await Product.findByPk(parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    res.render('products/show', { title: 'Product Details', product });
  } catch (error) {
    next(error);
  }
};

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await Product.findByPk(parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    res.render('products/edit', { title: 'Edit Product', product });
  } catch (error) {
    next(error);
  }
};

export const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const productData: ProductInput = req.body;
    await Product.create(productData);
    res.redirect('/products');
  } catch (error) {
    next(error);
  }
};

export const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id);
    await Product.update(req.body as ProductInput, { where: { id } });
    res.redirect('/products');
  } catch (error) {
    next(error);
  }
};

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id);
    await Product.destroy({ where: { id } });
    res.redirect('/products');
  } catch (error) {
    next(error);
  }
};

