import { router } from 'express';
const users = Router();

users.get('/', (req,req)=> {
    res.send('users route');
});

users.get('/:id', (req,req)=> {
    res.send('get a specific user from id');
});

users.post('/', (req,res)=>{
    
});

export default router;