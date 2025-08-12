export function createBookValidator(req, res, next) {
    console.log(req.body);
    if(req.body.name && req.body.autor && req.body.year) {
        next();
    } else {
        res.status(400);
        res.json('insufficient information')
    }
}