import { Request, Response, NextFunction } from 'express';
import User, { UserInput } from '../models/User';

export const index = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.findAll();
    res.render('users/index', { users, title: 'Users' });
  } catch (error) {
    next(error);
  }
};

export const newUser = (req: Request, res: Response) => {
  res.render('users/new', { title: 'New User', user: {} as UserInput });
};

export const show = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findByPk(parseInt(req.params.id));
    if (!user) return res.status(404).send('User not found');
    res.render('users/show', { title: 'User Details', user });
  } catch (error) {
    next(error);
  }
};

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findByPk(parseInt(req.params.id));
    if (!user) return res.status(404).send('User not found');
    res.render('users/edit', { title: 'Edit User', user });
  } catch (error) {
    next(error);
  }
};

export const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userData: UserInput = req.body;
    await User.create(userData);
    res.redirect('/users');
  } catch (error) {
    next(error);
  }
};

export const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id);
    await User.update(req.body as UserInput, { where: { id } });
    res.redirect('/users');
  } catch (error) {
    next(error);
  }
};

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id);
    await User.destroy({ where: { id } });
    res.redirect('/users');
  } catch (error) {
    next(error);
  }
};

