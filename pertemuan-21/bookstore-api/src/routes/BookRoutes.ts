import {Router} from "express";
import BookController from "../controllers/BookController.ts";

const router = Router();

router.get("/", BookController.getAll);
router.post("/", BookController.create)
router.put('/:id', BookController.update)
router.delete('/:id',BookController.delete)
router.get('/:id', BookController.get)

export default router;