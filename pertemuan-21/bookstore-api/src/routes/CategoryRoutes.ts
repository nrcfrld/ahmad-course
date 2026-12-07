import {Router} from "express";
import CategoryController from "../controllers/CategoryController.ts";

const router = Router();

router.get('/', CategoryController.getAll);
router.post("/", CategoryController.create)
router.put('/:id', CategoryController.update)
router.delete('/:id',CategoryController.delete)
router.get('/:id', CategoryController.get)

export default router;