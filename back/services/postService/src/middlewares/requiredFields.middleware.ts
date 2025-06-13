import { error } from "console";
import { request } from "http";
import Task from "../models/postModel";

export const requiredFieldBody = (fieldsRequired: any[]) => {

    return (req: any, res: any, next: any) => {
        console.log("req.body:", req.body);
        const missingFields: any[] = [];

        if(!req.body) {
            return res.status(400).json({
                error: `fields requested : ${fieldsRequired}`,
            });
        }

        fieldsRequired.forEach((field: any) => {
            if(!req.body[field]){
                missingFields.push(field)
            }
        });

        if(missingFields.length > 0){
            return res.status(400).json({
                error: `fields requested : ${missingFields.join(', ')}`,
            });
        }

        next();
    }
}

export const checkTaskExists = async (req: any, res: any, next: any) => {
    const { id } = req.params;
    try {
      const task = await Task.findById(id);
      if (!task) {
        return res.status(404).json({ message: 'Task not found' });
      }
  
      next();
    } catch (err) {
      return res.status(400).json({ message: 'Invalid task ID', error: err });
    }
};
