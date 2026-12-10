import { Router } from "express";
import validateRequest from "../../middleware/validateRequest";
import { openaiValidations } from "./openai.validation";
import { openaiController } from "./openai.controller";

export const openAiRoutes = Router();

openAiRoutes.post('/professional-text', validateRequest(openaiValidations.professionalTextZodSchema), openaiController.professionalTextGeneration);