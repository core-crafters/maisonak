import { professionalizeText } from "../../utils/AI/professionalTextEditor";

const professionalTextGeneration = async (text: string) => {
    const formattedText = await professionalizeText(text);
    return formattedText;
};

export const openaiService = {
    professionalTextGeneration,
};