
const requiredFieldBody = (fieldsRequired: any[]) => {
    return (req: any, res: any, next: any) => {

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

export default requiredFieldBody;

