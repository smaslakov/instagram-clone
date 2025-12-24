import { Router } from 'express';
import { authController } from '../controllers/auth.controller';

export const router = Router();

router.post('/login', (req, res, next) => {
  authController.login(req, res, next);
});
router.post('/logout', (req, res, next) => {
  authController.logout(req, res, next);
});
router.post('/validateAccessToken', (req, res, next) => {
  authController.validateAccessToken(req, res, next);
});
router.post('/validateRefreshToken', (req, res, next) => {
  authController.validateRefreshToken(req, res, next);
});
router.post('/refreshAccessToken', (req, res, next) => {
  authController.refreshAccessToken(req, res, next);
});
