import {router} from 'express';
const authentication = Router();

authentication.get ('/', (req,res)=>{
    res.send('Login route');
});
export default router;